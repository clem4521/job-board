import type {Request,Response} from "express";
import mongodb from "../../utils/mongodb.js";
import type { JobPost, PayType } from "../../types/JobsType.js";
class JobsController{

    constructor(){};

    async getJobsPosts(req:Request,res:Response){
        const db = await mongodb.db("test");

        const jobsPosts = await db.collection<JobPost>("JobPosts").find({}).toArray();
    
        res.json(jobsPosts);
    }

    getJobsPost(){}
    async createJobpost(req:Request,res:Response){
        const {role,bussinessName,description,payType} = req.body;
        const db = await mongodb.db("test");
        const jobsPosts = db.collection<JobPost>("JobPosts");

        const currentTime = new Date();

        await jobsPosts.insertOne({
            Role:role,
            BussinessName:bussinessName,
            Description:description,
            PayType:payType,
            CreateAt:currentTime,
            LastEditedAt:currentTime
        });

        res.status(201).json({
            message: "Job created successfully"
        });
    }
    editJobPost(){}
    deleteJobPost(){}
}

export default JobsController;