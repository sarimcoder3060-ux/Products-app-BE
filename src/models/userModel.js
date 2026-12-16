import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
     username: {
        type: String,
        required: true,
        unique: true
     },
     email: {
        type:String,
        required: true,
        unique:true
     },
     password: {
        type:String,
        required:true
     },
     age:{
        type: Number
     },
     otp:String,
     otpExpiry:Date,
     isEmailVerified:{
      type:Boolean,
      default: false
     },
     role:{
      type:String,
      default:"user"
     },
    
},{timestamps:true})

const User = mongoose.model("user",userSchema)

export default User