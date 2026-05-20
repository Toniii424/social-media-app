import { z } from "zod";
import { generalfieldValidation } from "../../middleware/validation.middleware";

export const loginSchema = {
  body: z.strictObject({
    email: generalfieldValidation.email,
    password: generalfieldValidation.password,
  }),
};

export const confirmEmailSchema = {
  body: z.strictObject({
    email: generalfieldValidation.email,
   // username: generalfieldValidation.username,
    otp: generalfieldValidation.otp,
  }),
};

export const signupSchema = {
  body: loginSchema.body
    .extend({
      username: generalfieldValidation.username,
      confirmPassword: generalfieldValidation.confirmPassword,
      gender: generalfieldValidation.gender.optional(),
      phone: generalfieldValidation.phone,

    })
    .superRefine((data, ctx) => {
      if (data.password !== data.confirmPassword) {
        ctx.addIssue({
          code: "custom",
          message: "password and confirm password must be the same",
          path: ["confirmPassword"],
        });
      }
      if (data.username?.split(" ").length !== 2) {
        ctx.addIssue({
          code: "custom",
          message: "user name must be first name and last name",
          path: ["username"],
        });
      }
    }),
};

export const logoutSchema = {
  body: z.strictObject({
   flag:generalfieldValidation.flag
  }),
};
