import express from "express"
import cors from "cors"
import mongoose from "mongoose"
import dotenv from "dotenv"

//load env variables
dotenv.config()

//init express

const app=express();

app.use(cors({
    origin:"http://localhost:5173"
}));

app.use(express.json());

//first api end point

app.get("/api/health",(req,res)=>{
    res.status(200).json({
        success:true,
        message:"shopsphere api is running",
        timestamp:new Date().toISOString()
    });
});

const PORT=process.env.PORT;// || 5000

const startServer=async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Mongo connected")

        app.listen(PORT,()=>{
            console.log(`server is running on port: ${PORT}`)
        });
    }catch(error){
        console.error("Data Connecton failed",error.message);
        process.exit(1);
    }
};

startServer();
