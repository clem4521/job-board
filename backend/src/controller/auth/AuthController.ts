import type { Request,Response } from "express";
import mysqlIntance from "../../utils/mysqlConfig.js";
import bcrypt from "bcrypt";
import type { RowDataPacket } from "mysql2";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import type { PrivateKey,Secret } from "jsonwebtoken";

dotenv.config({quiet:true});

const secert_key:Secret|PrivateKey = process.env.SECERT_KEY!;

interface User extends RowDataPacket{
    first_name:string
    last_name:string
    email:string
    password:string
}

class AuthController{
    constructor(){
        this.createUser = this.createUser.bind(this);
    }

    async createUser(req:Request,res:Response){
        const createUserQuery = `INSERT INTO user(first_name,last_name,email,password,create_AT,last_edited) VALUES (?,?,?,?,?,?)`
        const {first_name,last_name,email,password} = req.body||{};
        const current_date = new Date();
        const saltRounds = 10;

        const token = req.cookies.token;

        if(token){
            res.json({"Status":"","Message":"You are already login"});
            return;
        }

        if(!first_name||!last_name||!email||!password){
            res.json({
                "Status":"Error",
                "Message":"Input can't be empty"
            });
            return;
        }
        
        try{
            const salt = await bcrypt.genSalt(saltRounds);

            const hash_password = await bcrypt.hash(password, salt);

            const results = await mysqlIntance.query<User[]>(createUserQuery,[first_name,last_name,email,hash_password,current_date,current_date]);
            
            //Add private key
            const token = jwt.sign({email:email},secert_key,{algorithm:"HS256",expiresIn:"1h"});

            console.log(token);

            res.cookie("token",token,{
                httpOnly:true,
                secure:false,
                sameSite:"lax",
                maxAge:60*60*1000
            });

            res.json({
                "Status":"Successful",
                "Message":"Account was created"
            });
        }catch(error:any){
            console.log("Error code:", error.code);
            console.log("Full error:", error);

            if(error.code === "ER_NO_SUCH_TABLE"){
                await this.createTable();
                res.json({"Status":"Error","Message":"Table does not exists"});
            }

            if(error.code === "ER_DUP_ENTRY"){
                res.json({"Status":"Error","Message":"Email already exist"});
            }
        }
    }

    async login(req:Request,res:Response){
        const {email,password} = req.body;
        const getUserInfoQuery = `SELECT email,password FROM user WHERE email = ?`;

        const token = req.cookies.token;

        if(token){
            res.json({"Status":"","Message":"You are already login"});
            return;
        }

        try {
            const results = await mysqlIntance.query<User[]>(getUserInfoQuery,[email]);
            const user: User|undefined = results[0][0];

            if (user === undefined) {
                return res.status(404).json({
                    Status: "Error",
                    Message: "User not found"
                });
            }

            const passwordFromDB = user.password;
            const decrypt = await bcrypt.compare(password,passwordFromDB);

            if(decrypt){
                const token = jwt.sign({email:email},secert_key,{algorithm:"HS256",expiresIn:"1h"});

                res.cookie("token",token,{
                    httpOnly:true,
                    secure:false,
                    sameSite:"lax",
                    maxAge:60*60*1000
                });

                res.json({
                    "Status":"Successful",
                    "Message":"User is login"
                });
            }
        } catch (error) {
            console.log(error);
        }
    }

    logout(req:Request,res:Response){
        const token = req.cookies.token;
        if(token == undefined){
            res.json({"Status":"Error","Message":"User is not login"});
        }
        res.clearCookie("token");

        res.json({"Status":"Success","Message":"User has been logout"});
    }

    async createTable(): Promise<void> {
        const createUserTableQuery = `
            CREATE TABLE IF NOT EXISTS user (
                id INT PRIMARY KEY AUTO_INCREMENT,
                first_name VARCHAR(100) NOT NULL,
                last_name VARCHAR(100) NOT NULL,
                email VARCHAR(100) NOT NULL UNIQUE,
                password VARCHAR(255) NOT NULL,
                create_at DATETIME NOT NULL,
                last_edited DATETIME NOT NULL
            )
        `;

        try {
            const results = await mysqlIntance.query(createUserTableQuery);
            console.log("User table was created successfully");
        } catch (error) {
            console.error("Error creating user table:", error);
            throw error;
        }
    }

    isAuthenicate(req:Request,res:Response){
        res.send(true);
    }
}

export default AuthController;