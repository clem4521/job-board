import { MongoClient } from "mongodb";
import dotenv from "dotenv";
dotenv.config({quiet:true});

const url:string|undefined = process.env.URL!;
const mongodb = new MongoClient(url);


export default mongodb;