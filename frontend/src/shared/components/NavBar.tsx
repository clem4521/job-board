import { Link, useNavigate } from "react-router";

function NavBar(){
    const navigate = useNavigate();

    return(
        <header className="w-full h-[5vh] bg-green-400 border">
            <nav className="flex flex-row">
                <Link to={"/"} className="pl-2 w-[2vw]"><span className="text-white font-semibold">JP</span></Link>
                <div className="absolute right-0 flex flex-row mr-4 gap-2 text-white font-semibold">
                    <button className="hover:text-gray-200">Login</button>
                    <button onClick={()=>{navigate("/auth/register")}} className="hover:text-gray-200">Register</button>
                </div>
            </nav>
        </header>
    )
}

export default NavBar;