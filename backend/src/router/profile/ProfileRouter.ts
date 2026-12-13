import express,{Router} from "express";
import Authenticate from "../../middleware/auth/Authenicate.js";
import ProfileController from "../../controller/profile/ProfileController.js";

const profileRouter = express.Router();
const profileController = new ProfileController();

profileRouter.get("/profile",Authenticate,profileController.getUserDetails)

export default profileRouter;