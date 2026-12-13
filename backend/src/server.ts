import express from "express";
import dotenv from "dotenv";
import jobsRouter from "./router/jobs/JobRouter.js";
import mongodb from "./utils/mongodb.js";
import bodyParser from "body-parser";
import cors from "cors";
import coookieParser from "cookie-parser";

import dns from "node:dns";
import authRouter from "./router/auth/AuthRouter.js";
import Authenicate from "./middleware/auth/Authenicate.js";
import profileRouter from "./router/profile/ProfileRouter.js";

dotenv.config({quiet:true});

const server = express();
const port = process.env.PORT;

//Middlewares
server.use(cors({
    origin:process.env.FRONTENDURL,
    credentials: true
}));
server.use(bodyParser.urlencoded({extended:true}))
server.use(bodyParser.json())
server.use(coookieParser())

//Routers
server.use("/api",jobsRouter);
server.use("/api",authRouter);
server.use("/api",profileRouter);

//Test
server.get("/test",Authenicate,function (req,res){
    res.send("get tokein middleware");
})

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