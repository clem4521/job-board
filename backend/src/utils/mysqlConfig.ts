import mysql2 from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config({quiet:true});

const mysqlIntance = await mysql2.createPool({
    host:process.env.HOST!,
    user:process.env.MYSQL_USER!,
    password:process.env.PASSWORD!,
    database:process.env.MYSQL_DB!,
    waitForConnections:true,
    connectionLimit:5
});

export default mysqlIntance;