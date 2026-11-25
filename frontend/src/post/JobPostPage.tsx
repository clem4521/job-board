import { useEffect, useState } from "react";
import { useParams } from "react-router";
import instance from "../utils/axiosConfig";
import type { JobPost } from "../utils/types/JobPostTypes";

function JobPostPage(){
    const param = useParams();
    const id = param.id;
    const [jobInfo,setJobInfo] = useState<JobPost>();
    const [isEmpty,setIsEmpty] = useState<boolean>(false);

    useEffect(()=>{
        instance.get(`/api/jobs/${id}`)
        .then((res)=>{
            console.log(res)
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

            <main>
                <div className="flex flex-col">
                    <span>Similar Jobs</span>
                    <span>WORKING IN PROGRESS</span>
                </div>
                <div className="absolute left-[50%] w-125 -translate-x-62.5 top-0">
                    {isEmpty?
                        <div>
                            <span>Job Does not Exits</span>
                            <span></span>
                        </div>:
                        <div className="flex flex-col">
                            <div className="border flex flex-col">
                                <span>{jobInfo?.Role}</span>
                                <span className="">{jobInfo?.BussinessName}</span>
                                <span className="absolute right-0">{jobInfo?.PayType}</span>
                            </div>
                            <span>Description:</span>
                            <span>{jobInfo?.Description}</span>
                        </div>
                    }
                    <button className="bg-green-500 text-white font-semibold w-20 rounded-md pb-1">Apply</button>
                </div>
                <div className="absolute flex flex-col right-0 top-0 w-95">
                    <span>About the Company</span>
                    <span>WORKING IN PROGRESS</span>
                </div>
            </main>
            
        </div>
    )
}

export default JobPostPage;