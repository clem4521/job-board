import type { Request,Response } from "express";
import mysqlIntance from "../../utils/mysqlConfig.js";
import bcrypt from "bcrypt";

class AuthController{
    constructor(){
        this.createUser = this.createUser.bind(this);
    }

    async createUser(req:Request,res:Response){
        const createUserQuery = `INSERT INTO user(first_name,last_name,email,password,create_AT,last_edited) VALUES (?,?,?,?,?,?)`
        const {first_name,last_name,email,password} = req.body||{};
        const current_date = new Date();
        const saltRounds = 10;

        if(!first_name||!last_name||!email||!password){
            res.json({
                "Status":"Error",
                "Message":"Input can't be empty"
            });
            return;
        }
        
        try{
            const salt = await bcrypt.genSalt(saltRounds);

            const hash = await bcrypt.hash(password, salt);

            const results = await mysqlIntance.query(createUserQuery,[first_name,last_name,email,hash,current_date,current_date]);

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

        console.log("no")

        try {
            const results = await mysqlIntance.query(createUserTableQuery);
            console.log("User table was created successfully");
        } catch (error) {
            console.error("Error creating user table:", error);
            throw error;
        }
    }
}

export default AuthController;