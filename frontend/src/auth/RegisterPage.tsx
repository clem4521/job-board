import { useNavigate } from "react-router";

function RegisterPage(){
    const navigate = useNavigate();

    return (
        <div>
            <form className="relative left-[50%] top-[5vh] translate-x-[-15vw] border w-[30vw] h-[60vh] rounded-sm p-[1%] flex flex-col">
                <span className="">Register</span>
                <span>Create A New Account</span>
                <label>First name</label>
                <input placeholder="John" type="text" className="outline-1 pl-[0.5vw] rounded-sm"/>
                <label>Last Name</label>
                <input placeholder="Doe" type="text" className="outline-1 pl-[0.5vw] rounded-sm"/>
                <label>Email</label>
                <input placeholder="example1234@gmail.com" type="email" className="outline-1 pl-[0.5vw] rounded-sm"/>
                <label>Password</label>
                <input placeholder="pa33wurd12@1" type="password" className="outline-1 pl-[0.5vw] rounded-sm"/>
                <button className="bg-green-500 text-white font-bold w-[8vw] translate-x-[10vw] mt-[4%] mb-[4%] rounded-lg ">Sign Up</button>
                <div className="flex">
                    <button onClick={()=>{navigate("/")}} className="">Back</button>
                    <button className="ml-auto">Forgot Password</button>
                </div>
            </form>
        </div>
    )
}

export default RegisterPage;