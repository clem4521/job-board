import type { Request,Response } from "express";
import mysqlIntance from "../../utils/mysqlConfig.js";
import type { RowDataPacket } from "mysql2";


interface User_Name extends RowDataPacket{
    first_name:string,
    last_name:string
}

class ProfileController{
    constructor(){}

    async getUserDetails(req:Request,res:Response){
        const user = req.user;
        const getUserQuery = `SELECT first_name, last_name FROM user WHERE email = ?`;

        const results = await mysqlIntance.query<User_Name[]>(getUserQuery,[user?.email]);

        const first_name = results[0][0]?.first_name;
        const last_name = results[0][0]?.last_name;

        res.json({
            "Status":"Suuccessful",
            "Message":"Email Received",
            "Data":{
                "first_name":first_name,
                "last_name":last_name
            }
        })
    }
}

export default ProfileController;