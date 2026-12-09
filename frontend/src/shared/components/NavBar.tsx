import { Link, useNavigate } from "react-router";
import menuIcon from "../../assets/menu.svg";

function NavBar(){
    const navigate = useNavigate();

    return(
        <header className="w-full border h-7 lg:h-7.5  bg-green-400">
            <nav className="flex flex-row lg:-translate-y-0.5 lg:text-[20px]">
                <Link to={"/"} className="pl-2 w-[2vw]"><span className="text-white font-semibold">JP</span></Link>
                <div className="absolute right-0 flex flex-rows mr-4 gap-2 text-white font-semibold">
                    <button className="block lg:hidden"><img src={menuIcon}/></button>
                    <button className="hover:text-gray-200 hidden lg:block">Login</button>
                    <button onClick={()=>{navigate("/auth/register")}} className="hover:text-gray-200 hidden lg:block">Register</button>
                </div>
            </nav>
        </header>
    )
}

export default NavBar;