import { Router } from "express";
import { authentication } from "../../middleware/authentication.middleware";
import { TokenTypeEnum } from "../../utils/enums/token.enums";

import userService from "./user.service";


const router: Router = Router();



router.get("/profile" , authentication({tokenType:  TokenTypeEnum.ACCESS}) , userService.grtProfile)



export default router; 