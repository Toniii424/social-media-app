import { z } from "zod";
import {
  confirmEmailSchema,
  loginSchema,
  logoutSchema,
  signupSchema,
} from "./auth.validation";

export type SignupDTO = z.infer<typeof signupSchema.body>;
export type LoginDTO = z.infer<typeof loginSchema.body>;
export type ConfirmEmailDTO = z.infer<typeof confirmEmailSchema.body>;
export type IlogoutDTO = z.infer<typeof logoutSchema.body>;
