import mongoose from "mongoose";

export const dbConfig=async()=>{
    await mongoose.connect('mongodb://localhost:27017/GoogleLoginApp');
    console.log(`Db connected`);
    
}

