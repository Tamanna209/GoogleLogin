import mongoose from "mongoose";

 const userSchema=new mongoose.Schema({
    googleId:{
       type:String
    },
    username:{
        type:String
    },
    email:{
        type:String,
        unique:true
    },
    profilePic:{
        type:String
    }

})

export const UserModel=mongoose.model("Users", userSchema);
