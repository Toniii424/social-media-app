import { compareHash, genrateHash } from "./../../utils/security/hash";
import type { Request, Response } from "express";
import type { SignupDTO, LoginDTO, ConfirmEmailDTO } from "./auth.dto";
import { UserModel } from "../../DB/Models/user.model";
import { UserRepository } from "../../DB/repository/user.repo";
import { BadRequestException, ConflictException, NotFoundExeption } from "../../utils/response/error.response";
import { encrypt } from "../../utils/security/encryption";
import { generateOTP } from "../../utils/security/otp";
import { emailEvents } from "../../utils/events/email.events";

class AuthService {
  private _userModel = new UserRepository(UserModel);
  constructor() {}
  signup = async (req: Request, res: Response): Promise<Response> => {
    const { username, email, password, phone }: SignupDTO = req.body;

    const checkUser = await this._userModel.findOne({
      filter: { email },
      select: "email",
    });
    if (checkUser) {
      throw new ConflictException("Email already in use");
    }

    //otp generation
    const otp = generateOTP();
    const user = await this._userModel.create({
      data: [
        {
          username,
          email,
          password: await genrateHash(password),
          phone: await encrypt(phone),
          confirmEmailOTP: await genrateHash(otp),
        },
      ],
      options: { validateBeforeSave: true },
    });

    await emailEvents.emit("confirmEmail", { to: email, username, otp });

    // TODO: validate input, hash password, persist user
    console.log(user);
    return res
      .status(201)
      .json({ message: "Signup successful!", data: { user } });
  };

  confirmEmail = async (req: Request, res: Response): Promise<Response> => {
    const { email, otp }: ConfirmEmailDTO = req.body;

    const user = await this._userModel.findOne({
      filter: {
        email,
        confirmEmailOTP: { $exists: true },
        confirmEmail: { $exists: false },
      },
      select: "email confirmEmailOTP isEmailConfirmed",
    });

    if (!user) {
      throw new NotFoundExeption("Invalid email or email already confirmed");
    }
    if (!compareHash(otp, user.confirmEmailOTP as string)) {
      throw new BadRequestException("Invalid OTP");
    }
    await this._userModel.updateOne({
      filter: { email },
      update: {
        confirmEmail: new Date(),
        $unset: { confirmEmailOTP: true },
      },
      options: null,
    });
    console.log({ email, otp });

    return res.status(200).json({ message: "Email confirmed successfully!", data: {user} });
  };

  login = async (req: Request, res: Response): Promise<Response> => {
    const { email, password }: LoginDTO = req.body;

    // TODO: validate credentials, generate JWT
    console.log({ email, password });

    return res.status(200).json({ message: "Login successful!" });
  };
}

export default new AuthService();
