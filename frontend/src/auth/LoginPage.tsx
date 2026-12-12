function LoginPage(){
    return (
        <>
            <div className="relative left-[50%] top-[5vh] translate-x-[-15vw] border w-[30vw] h-[60vh] rounded-sm p-[1%] flex flex-col">
                <h1 className="text-4xl font-bold">Login</h1>
                <div>
                    <div className="flex flex-col">
                        <label className="lg:text-[20px]">Email</label>
                        <input type="email" placeholder="example@gmail.com" className="outline-1 h-8"/>
                    </div>
                    <div className="flex flex-col">
                        <label className="lg:text-[20px]">Password</label>
                        <input type="password" placeholder="pdfjeh172@i" className="outline-1 h-8"/>
                    </div>
                    <button className="lg:text-[20px] absolute left-[50%] translate-x-[-2vw] bg-green-500 text-white font-semibold w-[4vw] mt-4 rounded-sm">Login</button>
                </div>
            </div>
        </>
    )
}

export default LoginPage;