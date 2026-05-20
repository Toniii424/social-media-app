import { compareHash, genrateHash } from "./../../utils/security/hash";
import type { Request, Response } from "express";
import type { SignupDTO, LoginDTO, ConfirmEmailDTO } from "./auth.dto";
import { UserModel } from "../../DB/Models/user.model";
import { UserRepository } from "../../DB/repository/user.repo";
import {
  BadRequestException,
  ConflictException,
  NotFoundException,
} from "../../utils/response/error.response";
import { encrypt } from "../../utils/security/encryption";
import { generateOTP } from "../../utils/security/otp";
import { emailEvents } from "../../utils/events/email.events";
import { TokenService } from "../../utils/services/token";
import { LogoutTypeEnum, ProviderEnum } from "../../utils/enums/auth.enums";
import { revokeTokenKey, set } from "../../DB/redis/redis.sevice";
import { ACCESS_EXPIRES, CLIENT_ID } from "../../config/config.service";
import { OAuth2Client } from "google-auth-library";

class AuthService {
  private _userModel = new UserRepository(UserModel);
  private _tokenService = new TokenService();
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
          password,
          phone,
          // password: await genrateHash(password),
          // phone: await encrypt(phone),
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
      throw new NotFoundException("Invalid email or email already confirmed");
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

    return res
      .status(200)
      .json({ message: "Email confirmed successfully!", data: { user } });
  };

  login = async (req: Request, res: Response): Promise<Response> => {
    const { email, password }: LoginDTO = req.body;

    const user = await this._userModel.findOne({
      filter: { email, confirmEmail: { $exists: true } },
      select: "email password role",
    });

    if (!user) {
      throw new NotFoundException("Email not found or email not confirmed");
    }

    if (!compareHash(password, user.password as string)) {
      throw new BadRequestException("Invalid password");
    }

    const credentials = await this._tokenService.getNewLoginCredentials({
      _id: user._id.toString(),
      role: user.role!,
    });

    return res
      .status(200)
      .json({ message: "Login successful!", data: { credentials } });
  };

  logoutWithRedis = async (req: Request, res: Response): Promise<Response> => {
    const { flag } = req.body;
    let status = 200;
    switch (flag) {
      case LogoutTypeEnum.LOGOUT:
        await set({
          key: revokeTokenKey({ userId: req.decoded.id, jti: req.decoded.jti }),
          value: req.decoded.jti,
          ttl: Number(ACCESS_EXPIRES), //3600
        });
        status = 201;
        break;
      case LogoutTypeEnum.LOGOUT_FROM_ALL:
        await this._userModel.updateOne({
          filter: { _id: req.decoded.id },
          update: { $set: { changeCredentialsTime: Date.now() } },
          options: null,
        });
        status = 200;
        break;
    }
    return res.status(status).json({ message: "Logout successful!", data: {} });
  };

  vrifyGoogleAccount = async ({ idToken }: { idToken: string }) => {
    const client = new OAuth2Client();
    const ticket = await client.verifyIdToken({
      idToken,
      audience: CLIENT_ID,
    });
    const payload = ticket.getPayload();
    return payload;
  };

  loginWithGoogle = async (req: Request, res: Response) => {
    const { idToken } = req.body;
    const { email, picture, given_name, family_name, email_verified }: any =
      await this.vrifyGoogleAccount({ idToken });

    //logic
    if (!email_verified) {
      throw new BadRequestException("Email Not Verified");
    }

    const user = await this._userModel.findOne({ filter: { email } });
    //login
    if (user) {
      if (user.provider === ProviderEnum.GOOGLE) {
        const Credentials = await this._tokenService.getNewLoginCredentials(
          user as any,
        );

        return res.status(200).json({
          message: "Login successfuly with google",
          data: { Credentials },
        });
      }
    }

    //create user
    const newUser = await this._userModel.create({
      data: [
        {
          firstName: given_name,
          lastName: family_name,
          email,
          profilePic: picture,
          provider: ProviderEnum.GOOGLE,
        },
      ],
    });
    const Credentials = await this._tokenService.getNewLoginCredentials(
      newUser as any,
    );

    return res.status(201).json({
      message: "Login successfuly with google",
      data: { Credentials },
    });
  };
}

export default new AuthService();
