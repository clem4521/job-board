import { useNavigate } from "react-router";
import instance from "../utils/axiosConfig";
import React, { useEffect, useState } from "react";
import type { User } from "../utils/types/UserTypes";

function RegisterPage(){
    const navigate = useNavigate();
    const [isMissingInfo,setIsMissingInfo] = useState<boolean>(false);
    //const [isError,setIsError] = useState<boolean>(false);
    const [isEmailExist,setIsEmailExist] = useState<boolean>(false);

    const [user,SetUser] = useState<User>({
        name:{
            first_name:"",
            last_name:""
        },
        user_credentials:{
            email:"",
            password:""
        }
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
        
        if(!user.name.first_name||!user.name.last_name||!user.user_credentials.email||!user.user_credentials.password){
            setIsMissingInfo(true);
            return;
        }
        setIsEmailExist(false);
        setIsMissingInfo(false);
       
        try {
            await instance.post("/api/auth/register",{
                first_name:user?.name.first_name,
                last_name:user?.name.last_name,
                email:user?.user_credentials.email,
                password:user?.user_credentials.password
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
                <span className="lg:text-[36px] font-bold">Register</span>
                <span className="lg:text-[24px]">Create A New Account</span>
                <div className="flex flex-col gap-[4px]">
                    <label className="lg:text-[20px]">First name</label>
                    <input id="first_name_id" value={user?.name.first_name} onChange={(e)=>{SetUser({...user,name:{...user.name,first_name:e.target.value}})}} placeholder="John" type="text" className="outline-1 pl-[0.5vw] rounded-sm"/>
                    <label className="lg:text-[20px]">Last Name</label>
                    <input id="last_name_id" value={user?.name.last_name} onChange={(e)=>{SetUser({...user,name:{...user.name,last_name:e.target.value}})}} placeholder="Doe" type="text" className="outline-1 pl-[0.5vw] rounded-sm"/>
                    <label className="lg:text-[20px]">Email</label>
                    <input id="email_id" value={user?.user_credentials.email} onChange={(e)=>{SetUser({...user,user_credentials:{...user.user_credentials,email:e.target.value}})}} placeholder="example1234@gmail.com" type="text" className="outline-1 pl-[0.5vw] rounded-sm"/>
                    <label className="lg:text-[20px]">Password</label>
                    <input id="password_id" value={user?.user_credentials.password} onChange={(e)=>{SetUser({...user,user_credentials:{...user.user_credentials,password:e.target.value}})}} placeholder="pa33wurd12@1" type="password" className="outline-1 pl-[0.5vw] rounded-sm"/>
                </div>
                <span className={`${isMissingInfo?"block":"hidden"} lg:text-[20px]`}>Missing Infomation</span>
                <span className={`${isEmailExist?"block":"hidden"} lg:text-[20px]`}>Email Already Exists</span>
                <button onClick={createNewUser}className="bg-green-500 text-white font-bold w-[8vw] lg:w-[4vw] translate-x-[10vw] lg:translate-x-[11.5vw] mt-[4%] mb-[4%] rounded-lg lg:text-[20px]">Sign Up</button>
                <div className="flex">
                    <button type="button" onClick={() => navigate("/")} className="lg:text-[20px]">Back</button>
                    <button className="ml-auto lg:text-[20px]">Forgot Password</button>
                </div>
            </form>
        </div>
    )
}

export default RegisterPage;