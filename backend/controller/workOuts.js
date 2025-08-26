const workOutModel = require("./../models/WorkOut.js");
const createWorkOut = async(req,res)=>{
    try {
        const {title,reps,load} = req.body;
        const newWorkOUt = await workOutModel.create(
            {
                title,load,reps
            }
        )
        console.log(`title: ${title} | reps:${reps} |load:${load}`);
        return res.status(200).json({msg:"create a work out",data:newWorkOUt})
    } catch (error) {
        console.log(error);
        return res.status(500).json({message:"internal server error", error:error});
    }
}

const getAllWorkOut = async(req,res)=>{
    try {
        // get all the work out data
        const response = await workOutModel.find();
        
        // send them 
        return res.status(200).json({message:"Successful",
            data:response
        })
    } 
    catch (error) {
     console.log(error);
     return res.status(500).json({message:"server error",error:error});   
    }
}

const getTheWorkOut = async(req,res)=>{
    try {
        const {id} = req.params;
        // get the data by id 
        const response = await workOutModel.find({_id:id});
        return res.status(200).json({message:"successful",data:response})

    } catch (error) {
        return res.status(500).json({message:"internal server error",error:error})
    }
}

const updateWorkOut = async(req,res)=>{
    try {
        const {id} = req.params;
        const {title, load, reps} = req.body;
        const response = await workOutModel.findOneAndUpdate({_id:id},{title,load,reps});
        return res.status(200).json({message:"successful",Old_data:response});
        console.log(`id: ${id}`);
    } catch (error) {
        return res.status(500).json({message:"internal server error",error:error});
    }
}
const deleteTheWorkOut = async (req,res)=>{
    try {
        const {id} = req.params;
        const response = await workOutModel.deleteOne({_id:id});
        return res.status(200).json({message:"successful",data:response});
    } catch (error) {
        return res.status(500).json({message:"internal server error",error:error});
    }
}

module.exports ={
    createWorkOut,getAllWorkOut,getTheWorkOut,updateWorkOut,deleteTheWorkOut
}