import postgres from "postgres";

const postgresInstance = postgres('postgres://username:password@host:port/database',{
    host:"",
    port:5432,
    user:"",
    password:""
})

export default postgresInstance;