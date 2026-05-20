import { TokenTypeEnum } from "./../utils/enums/token.enums";
import { BadRequestException, ForbiddenException } from "../utils/response/error.response";
import { TokenService } from "./../utils/services/token";
import { NextFunction, Request, Response } from "express";
import { RoleEnum } from "../utils/enums/auth.enums";




export const authentication = ({ tokenType = TokenTypeEnum.ACCESS }) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const tokenService = new TokenService();
    if (!req.headers.authorization) {
      throw new BadRequestException("authorization haeder is missing");
    }
    const { user, decoded} =
      (await tokenService.decodedToken({
        authorization: req.headers.authorization,
        tokenType,
      })) || {};
      req.user = user;
      req.decoded = decoded;

      return next();
  };
};



export const authorization = ({ accessRoles = [] }:{
    accessRoles ?:RoleEnum[];
}) => {
  return async (req: Request, res: Response, next: NextFunction) => {
     if (!req.user.role || !accessRoles.includes(req.user.role)){
        throw new ForbiddenException("forbidden Request")
     }

      return next();
  };
};
