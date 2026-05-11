import { RoleEnum } from "./../../utils/enums/auth.enums";
import mongoose, { HydratedDocument, Schema } from "mongoose";

import { GenderEnum } from "../../utils/enums/auth.enums";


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

  phone?: string;
  address?: string;
  gender?: GenderEnum;
  role?: RoleEnum;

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
      required: true,
      minlength: 6,
      maxlength: 100,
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


UserSchema.virtual("username").set(function ( value: string) {
  const [firstName, lastName] = value.split(" ") ||[];
  this.set({firstName, lastName});
}).get(function () {
  return `${this.firstName} ${this.lastName}`;
});




export const UserModel = mongoose.model<IUser>("User", UserSchema);

export type HUserDocument = HydratedDocument<IUser>;
