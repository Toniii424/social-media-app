import { Request, Response, NextFunction } from "express";


export interface IError extends Error {
  statusCode: number;
}
export class ApplicationException extends Error {
  constructor(
    message: string,
    options?: ErrorOptions,
    public statusCode: number = 400,
  ) {
    super(message, options);
    this.name = this.constructor.name;
  }
}

export class BadRequestException extends ApplicationException {
  constructor(message: string, options?: ErrorOptions) {
    super(message, options, 400);
    this.name = this.constructor.name;
  }
}

export class NotFoundException extends ApplicationException {
  constructor(message: string, options?: ErrorOptions) {
    super(message, options, 404);
    this.name = this.constructor.name;
  }
}

export class ConflictException extends ApplicationException {
  constructor(message: string, options?: ErrorOptions) {
    super(message, options, 409);
    this.name = this.constructor.name;
  }
}

export class ForbiddenException extends ApplicationException {
  constructor(message: string, options?: ErrorOptions) {
    super(message, options, 403);
    this.name = this.constructor.name;
  }
}

export class UnauthorizedException extends ApplicationException {
  constructor(message: string, options?: ErrorOptions) {
    super(message, options, 401);
    this.name = this.constructor.name;
  }
}

export const globalErrorHandler = (
  err: IError,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  return res.status(err.statusCode || 500).json({
    message: err.message || "Internal Server Error",
    stack: err.stack,
    cause: err.cause,

  });
};
