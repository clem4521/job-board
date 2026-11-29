import type {Request,Response} from "express";
import mongodb from "../../utils/mongodb.js";
import type { JobPost, PayType } from "../../types/JobsType.js";
import { ObjectId } from "mongodb";
class JobsController{

    constructor(){};

    async getJobsPosts(req:Request,res:Response){
        const db = await mongodb.db("test");

        const jobsPosts = await db.collection<JobPost>("JobPosts").find({}).toArray();

        if(jobsPosts.length == 0){
            res.json({"Status":"Empty","Message":"There is no job post"})
        }
    
        res.json(jobsPosts);
    }

    async getJobsPost(req:Request,res:Response){
        const params = req.params;
        const id = params.id;
        try {
            const db = await mongodb.db("test");
            const jobsPosts =  await db.collection<JobPost>("JobPosts");
            const data = await jobsPosts.findOne({_id:new ObjectId(String(id))});
            if(data === null){
                return res.json({"Status":"Not Exists"})
            }
            res.json({
                "Status":"Ok",
                "info":data
            });
        } catch (error) {
            res.json({"Status":"Error"})
        }
    }
    async createJobpost(req:Request,res:Response){
        const {role,bussinessName,description,payType} = req.body;
        const currentTime = new Date();

        try {
            const db = await mongodb.db("test");
            const jobsPosts = db.collection<JobPost>("JobPosts");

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
        } catch (error) {
            console.log(error);
            res.json({"Status":"Error"});
        }
    }
    editJobPost(){}
    deleteJobPost(){}
}

export default JobsController;