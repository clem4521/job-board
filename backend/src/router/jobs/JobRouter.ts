import express,{Router} from "express";
import JobsController from "../../controller/jobs/JobsController.js";

const jobsRouter = express.Router();
const jobsController = new JobsController;

jobsRouter.get("/jobs",jobsController.getJobsPosts);
jobsRouter.get("/jobs/:id",jobsController.getJobsPost);

jobsRouter.post("/jobs",jobsController.createJobpost);

jobsRouter.put("/jobs/:id",jobsController.editJobPost);

jobsRouter.delete("/jobs/:id",jobsController.deleteJobPost);

export default jobsRouter;