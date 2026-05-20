import { Router } from "express";
import authService from "./auth.service";
import * as authValidation from "./auth.validation";
import { validation } from "../../middleware/validation.middleware";
import { authentication } from "../../middleware/authentication.middleware";
import { TokenTypeEnum } from "../../utils/enums/token.enums";
const router: Router = Router();

router.post(
  "/signup",
  validation(authValidation.signupSchema),
  authService.signup,
);
router.patch(
  "/confirm-email",
  validation(authValidation.confirmEmailSchema),
  authService.confirmEmail,
);
router.post(
  "/login",
  validation(authValidation.loginSchema),
  authService.login,
);

router.patch(
  "/logout",
  authentication({tokenType:TokenTypeEnum.ACCESS}),
  validation(authValidation.logoutSchema),
  authService.logoutWithRedis,
);

router.post("/GmailLogin" , authService.loginWithGoogle)

export default router;
