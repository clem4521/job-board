import { useEffect, useState } from "react";
import instance from "../utils/axiosConfig";
import type { JobPost } from "../utils/types/JobPostTypes";
import { Link } from "react-router";
import NavBar from "../shared/components/NavBar";

function HomePage(){
    const [posts,setPost] = useState<JobPost[]>([]);

    useEffect(()=>{
        instance.get<JobPost[]>("/api/jobs")
            .then((res)=>{
                setPost(res.data);
            }).catch((error)=>{
                console.log(error);
            }).finally(()=>{
                
            });
    },[]);

    return(
        <div>
            <NavBar/>
            <main className="w-full min-h-[95vh] box-border">
                <h1>Home</h1>
                <div className="relative left-[50%] w-[30vw] translate-x-[-15vw] text-[12px] lg:text-[16px] flex flex-col gap-4 ">
                    {posts.length>0?(
                    posts.map(({_id,Role,BussinessName,PayType}:JobPost)=>(
                        <Link key={_id} to={`/${_id}`}>
                            <div className="border rounded-sm pl-2 relative group cursor-default">
                                <span className="group-hover:border-b">{Role}</span><br/>
                                <span>{BussinessName}</span>
                                <span className="absolute right-0 pr-2 top-0 hidden lg:block md:block">{PayType}</span>
                            </div>
                        </Link>
                    ))):(
                        <div className="text-center">
                            <span>There is no job post at the moment</span>
                        </div>
                    )
                    }
                </div>
            </main>
        </div>
    )
}

export default HomePage;