import express,{Router} from "express";
import AuthController from "../../controller/auth/AuthController.js";
import Authenticate from "../../middleware/auth/Authenicate.js";

const authRouter = express.Router();
const authController = new AuthController();

authRouter.post("/auth/login", authController.login);

authRouter.post("/auth/register", authController.createUser);

authRouter.get("/auth/isAuthenicate",Authenticate,authController.isAuthenicate);

authRouter.delete("/auth/logout",authController.logout);

export default authRouter;