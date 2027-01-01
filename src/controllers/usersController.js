import User from "../models/userModel.js";
import dotenv from 'dotenv'
import jwt from 'jsonwebtoken'

dotenv.config()

const usersController = async (req,res) => {
       try {
           
       const currentUser = req.user
       const user = await User.findOne({email:currentUser.email}).select("-password -otp -otpExpiry")
        

       if(!user){
            return  res.status(404).json({
        "status": "false",
        "message": "user not found"
       })
       }

       res.status(200).json({
        "status": "true",
        "users": user
       })
       } catch (error) {
         res.status(400).json({
        "status": "false",
        "message":error.message
       })
       }
}

const updateUserController = async(req,res,next) => {
       try {
        
          const { username, age } = req.body
          await User.findByIdAndUpdate(req.user.id, { username, age }, { runValidators: true })

        res.status(200).json({
              "status":"true",
              "message":"updated successfully"
        })

       } catch (error) {
               res.status(400).json({
              "status":"false",
              "message":error.message
        })
       }
}

export {usersController,updateUserController}