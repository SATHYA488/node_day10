import mongoose from "mongoose";

const modeluser = new mongoose.Schema({
    username:String,
    useremail:String,
    userpassword:String
},{timestamps:true})

const userschema = mongoose.model("register",modeluser)

export default userschema