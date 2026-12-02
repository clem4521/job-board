import express,{Router} from "express";
import AuthController from "../../controller/auth/AuthController.js";

const authRouter = express.Router();
const authController = new AuthController();

authRouter.post("/auth/register", authController.createUser);
authRouter.get("/auth/login",authController.login);

export default authRouter;