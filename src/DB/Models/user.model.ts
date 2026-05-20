import { ProviderEnum, RoleEnum } from "./../../utils/enums/auth.enums";
import mongoose, { HydratedDocument, Schema } from "mongoose";

import { GenderEnum } from "../../utils/enums/auth.enums";
import { genrateHash } from "../../utils/security/hash";
import { encrypt } from "../../utils/security/encryption";
import { emailEvents } from "../../utils/events/email.events";
import { generateOTP } from "../../utils/security/otp";
import { log } from "console";

//interface
export interface IUser {
  firstName: string;
  lastName: string;
  username: string;

  email: string;
  confirmEmailOTP?: string;
  confirmEmail?: Date;

  password: string;
  resetPasswordOTP?: string;

  profilePic?: string;

  phone: string;
  address?: string;
  gender?: GenderEnum;
  role?: RoleEnum;
  provider?: ProviderEnum;

  changeCredentialsTime: Date;
  createdAt: Date;
  updatedAt?: Date;
}

export const UserSchema = new Schema<IUser>(
  {
    firstName: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 100,
    },
    lastName: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 100,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      //trim: true,
    },
    confirmEmailOTP: {
      type: String,
    },
    confirmEmail: {
      type: Date,
    },
    password: {
      type: String,
      required: function (): boolean {
        return this.provider === ProviderEnum.SYSTEM;
      },
      minlength: 6,
      maxlength: 100,
    },
    profilePic: {
      type: String,
    },
    resetPasswordOTP: {
      type: String,
    },
    phone: {
      type: String,
    },
    address: {
      type: String,
    },
    gender: {
      type: String,
      enum: Object.values(GenderEnum),
      default: GenderEnum.Male,
    },

    role: {
      type: String,
      enum: Object.values(RoleEnum),
      default: RoleEnum.user,
    },
    provider: {
      type: String,
      enum: Object.values(ProviderEnum),
      default: ProviderEnum.SYSTEM,
    },
    changeCredentialsTime: {
      type: Date,
      default: Date.now,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
    },
    toObject: {
      virtuals: true,
    },
  },
);

UserSchema.virtual("username")
  .set(function (value: string) {
    const [firstName, lastName] = value.split(" ") || [];
    this.set({ firstName, lastName });
  })
  .get(function () {
    return `${this.firstName} ${this.lastName}`;
  });

UserSchema.pre("validate", function () {
  this.email = this.email.toLocaleLowerCase().trim();
});

UserSchema.pre(
  "save",
  async function (this: HUserDocument & { wasNew: boolean }) {
    this.wasNew = this.isNew;
    if (this.isModified("password")) {
      this.password = await genrateHash(this.password);
    }
    if (this.isModified("phone")) {
      this.phone = await encrypt(this.phone);
    }
  },
);

UserSchema.post("save", async function () {
  const that = this as HUserDocument & { wasNew: boolean };
  console.log(that.wasNew);
  if (that.wasNew) {
    await emailEvents.emit("confirmEmail", {
      otp: generateOTP(),
      to: this.email,
      username: this.username,
    });
  }
});


UserSchema.pre("updateOne" ,{document:true} ,async function(){
  console.log(this);
  
})

// UserSchema.pre("insertMany", async function (docs) {
//   console.log(this, docs);
// });

// UserSchema.post("insertMany", async function (docs, next) {
//   console.log(this, docs);
//   next();
// });

export const UserModel = mongoose.model<IUser>("User", UserSchema);

export type HUserDocument = HydratedDocument<IUser>;
