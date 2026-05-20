import { NextFunction, Request, Response } from "express";
import { ZodError, ZodType } from "zod";
import { z } from "zod";
import { BadRequestException } from "../utils/response/error.response";
import { LogoutTypeEnum } from "../utils/enums/auth.enums";

type KeyRequestType = keyof Request;
type SchemaType = Partial<Record<KeyRequestType, ZodType>>;

export const validation = (schema: SchemaType) => {
  return (req: Request, res: Response, next: NextFunction): NextFunction => {
    const validateError: Array<{
      key: KeyRequestType;
      issues: Array<{
        message: string;
        path: (string | number | symbol)[];
        code: string;
      }>;
    }> = [];

    for (const key of Object.keys(schema) as KeyRequestType[]) {
      if (!schema[key]) continue;

      const validateRequests = schema[key].safeParse(req[key]);
      if (!validateRequests.success) {
        const errors = validateRequests.error as ZodError;
        validateError.push({
          key,
          issues: errors.issues.map((issue) => {
            return {
              message: issue.message,
              path: issue.path,
              code: issue.code,
            };
          }),
        });
      }
    }
    if (validateError.length > 0) {
      throw new BadRequestException("Validation failed", {
        cause: validateError,
      });
    }

    return next() as unknown as NextFunction;
  };
};

export const generalfieldValidation = {
  username: z
    .string({ error: "user name is required" })
    .min(3, { error: "user name must be at least 3 characters" })
    .max(20, { error: "user name must be at most 20 characters" }),
  confirmPassword: z
    .string({ error: "confirmPassword must be string" })
    .min(6)
    .max(100),
  email: z.email({ error: "email is required" }),
  password: z.string({ error: "password must be string" }).min(6).max(100),
  gender: z.enum(["MALE", "FEMALE"], {
    error: "gender must be  male or female",
  }),
  phone: z.string({ error: "phone must be string" }).min(10).max(15),
  otp: z.string({ error: "otp must be string" }).regex(/^\d{4,6}$/, { error: "otp must be a numeric string of 4 to 6 characters" }),
  flag:z.enum(LogoutTypeEnum),
  
};
