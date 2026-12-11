import type { Request, Response, NextFunction } from "express";
import jwt,{type JwtPayload} from "jsonwebtoken";
import bcrypt from "bcrypt"
import dotenv from "dotenv";
dotenv.config({quiet:true});

interface EmailJwtPayload extends JwtPayload{
    email:string;
}

async function Authenticate(req: Request, res: Response, next: NextFunction) {
    const secert_key:string|undefined = process.env.SECERT_KEY!;

    try {
        const token = req.cookies?.token;

        if(token == undefined){
            return res.status(401).json({"Status":"Error","Message":"Token can't be undefine"})
        }

        const decoded = jwt.verify(token, secert_key) as EmailJwtPayload;

        if (typeof decoded === "string") {
            throw new Error("Invalid token payload");
        }

        req.user ={
            email:decoded.email
        };

        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
}

export default Authenticate;