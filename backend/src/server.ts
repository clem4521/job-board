import express from "express";
import dotenv from "dotenv";

dotenv.config({quiet:true});

const server = express();
const port = process.env.PORT;

server.use('/',(req,res)=>{
    res.send("Hello d");
})

server.listen(port,()=>{
    console.log(`Server started in port ${port}`);
});