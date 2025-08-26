import { WorkOutcontext } from "../context/WorkOutContext";
import { useContext } from "react";

export const  useWorkOutContext = ()=>{
    const context = useContext(WorkOutcontext);
    if(!context){
        throw Error("useworkoutcontext must be with in the WorkOutContexztprivder");
    }
    return context;
}