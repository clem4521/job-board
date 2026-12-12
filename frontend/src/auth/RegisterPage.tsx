import { useNavigate } from "react-router";
import instance from "../utils/axiosConfig";
import React, { useEffect, useState } from "react";
import type { User } from "../utils/types/UserTypes";

function RegisterPage(){
    const navigate = useNavigate();
    const [isError,setIsError] = useState<boolean>(false);
    const [isEmailExist,setIsEmailExist] = useState<boolean>(false);

    const [user,SetUser] = useState<User>({
        first_name:"",
        last_name:"",
        email:"",
        password:""
    });

    useEffect(()=>{
        instance.get("/api/auth/isAuthenicate").then((res)=>{
            if(res.data == true){
                navigate("/")
            }
        });
    },[]);


    async function createNewUser(e:React.MouseEvent<HTMLButtonElement>){
        e.preventDefault();
        
        if(!user.first_name||!user.last_name||!user.email||!user.password){
            setIsError(true);
            return;
        }
        setIsEmailExist(false);
        setIsError(false);
       
        try {
            await instance.post("/api/auth/register",{
                first_name:user?.first_name,
                last_name:user?.last_name,
                email:user?.email,
                password:user?.password
            }).then((res)=>{
                if(res.data.Message == "Email already exist"){
                    setIsEmailExist(true);
                    return;
                }

                navigate("/")
            });
        } catch (error) {
            console.log(error);
        }
    }


    return (
        <div>
            <form className="relative left-[50%] top-[5vh] translate-x-[-15vw] border w-[30vw] h-[60vh] rounded-sm p-[1%] flex flex-col">
                <span className="">Register</span>
                <span>Create A New Account</span>
                <label>First name</label>
                <input id="first_name_id" value={user?.first_name} onChange={(e)=>{SetUser({...user,first_name:e.target.value})}} placeholder="John" type="text" className="outline-1 pl-[0.5vw] rounded-sm"/>
                <label>Last Name</label>
                <input id="last_name_id" value={user?.last_name} onChange={(e)=>{SetUser({...user,last_name:e.target.value})}} placeholder="Doe" type="text" className="outline-1 pl-[0.5vw] rounded-sm"/>
                <label>Email</label>
                <input id="email_id" value={user?.email} onChange={(e)=>{SetUser({...user,email:e.target.value})}} placeholder="example1234@gmail.com" type="text" className="outline-1 pl-[0.5vw] rounded-sm"/>
                <label>Password</label>
                <input id="password_id" value={user?.password} onChange={(e)=>{SetUser({...user,password:e.target.value})}} placeholder="pa33wurd12@1" type="password" className="outline-1 pl-[0.5vw] rounded-sm"/>
                <span className={`${isError?"block":"hidden"}`}>Missing Infomation</span>
                <span className={`${isEmailExist?"block":"hidden"}`}>Email Already Exists</span>
                <button onClick={createNewUser}className="bg-green-500 text-white font-bold w-[8vw] translate-x-[10vw] mt-[4%] mb-[4%] rounded-lg ">Sign Up</button>
                <div className="flex">
                    <button type="button" onClick={() => navigate("/")} className="">Back</button>
                    <button className="ml-auto">Forgot Password</button>
                </div>
            </form>
        </div>
    )
}

export default RegisterPage;