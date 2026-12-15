import User from "../models/userModel.js";
import dotenv from 'dotenv'
import jwt from 'jsonwebtoken'

dotenv.config()

const usersController = async (req,res) => {
       try {
        const allUsers = await User.find()
       res.status(200).json({
        "status": "true",
        "users": allUsers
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
        
          const updateUser = await User.findByIdAndUpdate(req.user.id, req.body)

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