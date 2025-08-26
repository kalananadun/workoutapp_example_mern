const express = require("express");
require("dotenv/config");

const mongoose = require("mongoose");
const cors = require("cors");
const MONGO_URI = process.env.MONGO_URI;
const app =express();
const workOutRoute = require("./routes/workout.js");

const PORT = process.env.PORT || 4000;
app.use(cors());
app.use(express.json());
// middleware
app.use((req,res,next)=>{
    console.log(`${req.path} 
        ${req.method}`);
    next();
})
app.use("/api/workout",workOutRoute);

mongoose.connect(MONGO_URI).then(()=>{
app.listen(PORT,()=>{
    try {
        console.log(`listening to the PORT = ${PORT}`);
    } catch (error) {
        console.log(error);
    }
})
}).catch((e)=>{
    console.log(`Server error cannot connect to the Database
        error:${e}`);
})
