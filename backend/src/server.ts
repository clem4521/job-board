import express from "express";
import dotenv from "dotenv";
import jobsRouter from "./router/jobs/JobRouter.js";
import mongodb from "./utils/mongodb.js";
import bodyParser from "body-parser";
import cors from "cors";

import dns from "node:dns";
import authRouter from "./router/auth/AuthRouter.js";

dotenv.config({quiet:true});

const server = express();
const port = process.env.PORT;

server.use(cors({
    origin:process.env.FRONTENDURL,
    credentials: true
}));

server.use(bodyParser.urlencoded({extended:true}))
server.use(bodyParser.json())

server.use("/api",jobsRouter);
server.use("/api",authRouter);

dns.setServers([
    "8.8.8.8",
    "8.8.4.4"
]);

async function conectToDB(){
    try{
        await mongodb.connect();
        console.log("Connected Successful");
        return mongodb;
    }catch(error){
        console.log(error);
    }
}

conectToDB();

server.listen(port,()=>{
    console.log(`Server started in port ${port}`);
});