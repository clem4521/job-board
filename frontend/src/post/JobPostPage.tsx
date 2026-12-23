import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import instance from "../utils/axiosConfig";
import type { JobPost } from "../utils/types/JobPostTypes";
import NavBar from "../shared/components/NavBar";

function JobPostPage(){
    const param = useParams();
    const id = param.id;
    const [jobInfo,setJobInfo] = useState<JobPost>();
    const [isEmpty,setIsEmpty] = useState<boolean>(false);

    let navigate = useNavigate();

    const checkAuth = ():boolean => {
        try {
            instance.get("/api/auth/isAuthenicate").then((res)=>{
                if(res.data === true){
                    setIsAuthenicate(true);
                    return true;
                }else{
                    setIsAuthenicate(false);
                }
            })
        } catch (error) {
            console.clear();
            return false;  
        }

        return false;
    }

    const [isAuthenicate,setIsAuthenicate] = useState<boolean>(checkAuth);

    const apply = () => {
        try {
            if(isAuthenicate){
                //TODO:Create the page to put your details;
                navigate("")
            }else{
                const warningContent = document.getElementById("warning") as HTMLSpanElement;
                warningContent.style.color = "red";
                warningContent.style.fontWeight = "700"

                navigate("/auth/register")
            }
        } catch (error:any) {
            console.log(error)
        }
        
        
    }

    useEffect(()=>{
        instance.get(`/api/jobs/${id}`)
        .then((res)=>{
            //console.log(res)
            switch (res.data.Status) {
                case 'Ok':
                    setJobInfo(res.data.info);
                    setIsEmpty(false);
                    break;

                case "Error":
                    setIsEmpty(true);
                    break;

                default:
                    console.error("Unexpected API response");
                    break;
            }
        });
    },[]);
    return (
        <div>
            <NavBar/>
            <main className="w-full min-h-[95vh] box-border overflow-x-hidden">
                <div>
                    <button onClick={()=>{navigate(-1)}}>Back</button>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr_1fr] gap-4 w-full min-w-0 px-4">

                    {/* Box One */}
                    <div className="border rounded-md p-3 min-w-0 max-w-full flex flex-col">
                        <span>Similar Jobs</span>
                        <span>WORKING IN PROGRESS</span>
                    </div>

                    {/* Box Two */}
                    <div className="border rounded-md p-3 min-w-0 max-w-full">
                        {isEmpty ?
                            <div>
                                <span>Job Does not Exist</span>
                            </div> :
                            <div className="flex flex-col min-w-0">

                                <div className="border flex flex-col relative p-3">
                                    <span>{jobInfo?.Role}</span>
                                    <span>{jobInfo?.BussinessName}</span>
                                    <span className="absolute right-2 top-2">
                                        {jobInfo?.PayType}
                                    </span>
                                </div>

                                <span>Description:</span>

                                <p className="w-full min-w-0 max-w-full whitespace-pre-line wrap-break-word">
                                    {jobInfo?.Description?.replace(/\s+/g, " ").trim()}
                                </p>
                            </div>
                        }

                        <span id="warning" className={`${isAuthenicate?"hidden":"block"}`}>NEED TO LOGIN OR REGISTER BEFORE APPLYING</span>

                        <button onClick={apply} className={`bg-green-500 text-white font-semibold w-20 rounded-md pb-1 mt-3 ${isEmpty?"hidden":"block"}`}>
                            Apply
                        </button>
                    </div>
 
                    {/* Box Three */}
                    <div className="border rounded-md p-3 min-w-0 max-w-full flex flex-col">
                        <span>About the Company</span>
                        <span>WORKING IN PROGRESS</span>
                    </div>

                </div>
            </main>
                        
        </div>
    )
}

export default JobPostPage;