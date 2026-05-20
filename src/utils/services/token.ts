import { SignatureEnum, TokenTypeEnum } from "./../enums/token.enums";
import jwt, { JwtPayload } from "jsonwebtoken";
import {
  TOKEN_ACCESS_ADMIN_SECRET_KEY,
  TOKEN_ACCESS_USER_SECRET_KEY,
  TOKEN_REFRESH_USER_SECRET_KEY,
  TOKEN_REFRESH_ADMIN_SECRET_KEY,
  ACCESS_EXPIRES,
  REFRESH_EXPIRES,
} from "../../config/config.service";
import { RoleEnum } from "../enums/auth.enums";
import { v4 as uuid } from "uuid";
import { BadRequestException, NotFoundException, UnauthorizedException } from "../response/error.response";
import { UserRepository } from "../../DB/repository/user.repo";
import { HUserDocument, UserModel } from "../../DB/Models/user.model";
import { get, revokeTokenKey } from "../../DB/redis/redis.sevice";

export interface customJwtPayload extends JwtPayload {
  id: string;
  jti: string;
}

export class TokenService {
  private readonly _userRapo = new UserRepository(UserModel);
  constructor() {}

  sign = async (
    payload: object,
    secret: string,
    options?: jwt.SignOptions,
  ): Promise<string> => {
    return jwt.sign(payload, secret, options);
  };

  verify = async (token: string, secret: string): Promise<customJwtPayload> => {
    return jwt.verify(token, secret) as customJwtPayload;
  };

  getSignature = ({
    signatuerlevel = SignatureEnum.USER,
  }): { accessSignature: string; refreshSignature: string } => {
    const signature = {
      accessSignature: "",
      refreshSignature: "",
    };

    switch (signatuerlevel) {
      case SignatureEnum.ADMIN:
        signature.accessSignature = TOKEN_ACCESS_ADMIN_SECRET_KEY as string;
        signature.refreshSignature = TOKEN_REFRESH_ADMIN_SECRET_KEY as string;
        break;

      default:
        signature.accessSignature = TOKEN_ACCESS_USER_SECRET_KEY as string;
        signature.refreshSignature = TOKEN_REFRESH_USER_SECRET_KEY as string;
        break;
    }

    return signature;
  };

  getNewLoginCredentials = async (user: { _id: string; role: RoleEnum }) => {
    const signature = this.getSignature({
      signatuerlevel:
        user.role !== RoleEnum.Admin ? SignatureEnum.USER : SignatureEnum.ADMIN,
    });

    const jwtid = uuid();

    const accessToken = await this.sign(
      { id: user._id, jti: jwtid, role: user.role },
      signature.accessSignature,
      { expiresIn: Number(ACCESS_EXPIRES) },
    );

    const refreshToken = await this.sign(
      { id: user._id, jti: jwtid, role: user.role },
      signature.refreshSignature,
      { expiresIn: Number(REFRESH_EXPIRES) },
    );

    return {
      accessToken,
      refreshToken,
      jwtid,
      tokenType: "Bearer",
    };
  };

  decodedToken = async ({
    authorization,
    tokenType = TokenTypeEnum.ACCESS,
  }: {
    authorization: string;
    tokenType?: TokenTypeEnum;
  }) : Promise<{user:HUserDocument ; decoded :customJwtPayload}> => {
    if (!authorization) {
      throw new BadRequestException("authorization header is missing");
    }

    const [Bearer, token] = authorization.split(" ") || [];

    if (!Bearer || !token) {
      throw new BadRequestException("invalid token format");
    }

    //signature

    let signature = await this.getSignature({
      signatuerlevel:
        Bearer === "Admin " ? SignatureEnum.ADMIN : SignatureEnum.USER,
    });

    const secret =
      tokenType === TokenTypeEnum.ACCESS
        ? signature.accessSignature
        : signature.refreshSignature;

    const decoded = await this.verify(token, secret);

    const isRevoked = await get({key:revokeTokenKey({userId:decoded.id , jti :decoded.jti })})

    if(isRevoked){
      throw new UnauthorizedException("token is Revoked")
    }

    const user = await this._userRapo.findById({ id: decoded.id });

    if (!user){
      throw new NotFoundException("Not Registed Account")
    }
    return {user , decoded};
  };
}
