import { useEffect,useState } from "react";
import { Link, useNavigate } from "react-router";
import menuIcon from "../../assets/menu.svg";
import instance from "../../utils/axiosConfig";

interface Name {
    first_name:string,
    last_name:string
}

function NavBar(){
    const navigate = useNavigate();
    const [user,setUser] = useState<Name>();
    const [isAuthenicate,setIsAuthenicate] = useState<boolean>(false);

    useEffect(()=>{
        const getUser = async () => {
            try {
                const res = await instance.get("/api/profile");
                setUser(res.data.Data);
                setIsAuthenicate(true);   
            } catch (error: any) {
                if (error.response?.status === 401) {
                    // console.log("User is not authenticated");
                    setIsAuthenicate(false);
                }
            }
        };

        getUser();
    },[]);

    return(
        <header className="w-full border h-7 lg:h-7.5  bg-green-400">
            <nav className="flex flex-row lg:-translate-y-0.5 lg:text-[20px]">
                <Link to={"/"} className="pl-2 w-[2vw]"><span className="text-white font-semibold">JP</span></Link>
                <div className="absolute right-0 mr-4 gap-2 text-white font-semibold hidden lg:flex lg:flex-rows">
                   {
                    isAuthenicate? (
                        <>
                            <span>{user?.first_name}</span>
                        </>
                    ):(
                        <>
                            <button onClick={()=>{navigate("/auth/login")}} className="hover:text-gray-200">Login</button>
                            <button onClick={()=>{navigate("/auth/register")}} className="hover:text-gray-200">Register</button>
                        </>
                    )
                   }
                </div>
                <div className="absolute right-2 block lg:hidden">
                    <button className=""><img src={menuIcon}/></button>
                </div>
            </nav>
        </header>
    )
}

export default NavBar;