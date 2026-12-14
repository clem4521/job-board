import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import type { UserCredentials } from "../utils/types/UserTypes";
import instance from "../utils/axiosConfig";

function LoginPage(){
    const navigate = useNavigate();
    const [isMissingInfo,setIsMissingInfo] = useState<boolean>(false);

    const [userCredentials,setUserCredentials] = useState<UserCredentials>({
        email:"",
        password:""
    })

    useEffect(()=>{
        instance.get("/api/auth/isAuthenicate").then((res)=>{
            if(res.data == true){
                navigate("/")
            }
        });
    },[]);


    async function login(e:React.MouseEvent<HTMLButtonElement>){
        e.preventDefault();
        
        if(!userCredentials.email||!userCredentials.password){
            setIsMissingInfo(true);
            return;
        }

        setIsMissingInfo(false);
       
        try {
            await instance.post("/api/auth/login",{
               email:userCredentials.email,
               password:userCredentials.password
            }).then((res)=>{
                console.log(res)
                navigate("/")
            });
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <>
           <form>
                 <div className="relative left-[50%] top-[5vh] translate-x-[-15vw] border w-[30vw] h-[40vh] rounded-sm p-[1%] flex flex-col">
                    <h1 className="lg:text-[20px] font-bold">Login</h1>
                    <div>
                        <div className="flex flex-col">
                            <label className="lg:text-[16px]">Email</label>
                            <input value={userCredentials.email} onChange={(e)=>{setUserCredentials({...userCredentials,email:e.target.value})}} type="email" placeholder="example@gmail.com" className="outline-1 pl-[0.5vw]"/>
                        </div>
                        <div className="flex flex-col">
                            <label className="lg:text-[16px]">Password</label>
                            <input value={userCredentials.password} onChange={(e)=>{setUserCredentials({...userCredentials,password:e.target.value})}} type="password" placeholder="pdfjeh172@i" className="outline-1 pl-[0.5vw]"/>
                        </div>
                        <span className={`${isMissingInfo?"block":"hidden"} lg:text-[16px]`}>Missing Infomation</span>
                        <div className="flex flex-row absolute lg:w-[28vw] bottom-12">
                            <button type="button" onClick={() => navigate("/")} className="">Back</button>
                            <button onClick={login}className="bg-green-500 text-white font-semibold rounded-md absolute lg:left-[50%] lg:w-[5vw] lg:translate-x-[-2.5vw]">Sign Up</button>
                            <button className="absolute right-0">Forgot Password</button>
                        </div>
                    </div>
                </div>
           </form>
        </>
    )
}

export default LoginPage;