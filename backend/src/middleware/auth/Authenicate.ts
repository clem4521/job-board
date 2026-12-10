import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config({quiet:true});

function Authenticate(req: Request, res: Response, next: NextFunction) {

    const secert_key:string|undefined = process.env.SECERT_KEY!;

    try {
        const token = req.cookies?.token;

        if (!token) {
            return res.status(401).json({
                message: "Unauthorized: Token missing"
            });
        }

        const decoded = jwt.verify(token, secert_key);

        console.log(decoded);

        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
}

export default Authenticate;