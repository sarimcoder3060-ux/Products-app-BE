import User from "../models/userModel.js"
import bcrypt from "bcryptjs"
import { v4 as uuidv4 } from 'uuid';
import { sendEmailOTP } from "../services/sendOtp.js";
import dotenv from 'dotenv'
import jwt from 'jsonwebtoken'

dotenv.config()

const signupController = async(req,res) => {
    try {

    // role and verification status can't be set by the client
    const { username, email, password, age } = req.body
    const hashed = password ? await bcrypt.hash(String(password), 10) : undefined

    const user = new User({ username, email, age, password: hashed })
    
    const otp = uuidv4().slice(0,4)

   user.otp = otp
   user.otpExpiry = Date.now() + 300000
     await user.save()
    
    const returnSendEmail = await sendEmailOTP(user.email,otp)

    res.status(200).json({
        "status": "true",
        "message": "user added succesfully",
        "msg": returnSendEmail
    })
    } catch (error) {
        res.status(400).json({
            "status":"false",
            "message": error.message
        })
    }
   

}

const resendOtpController = async(req,res) => {
     try {

         let data = req.body

         const user = await User.findOne({email:data.email})

         if(!user){
               return res.status(404).json({
                    "status":"false",
                    "message":"user not found"
                })
            }
        

         user.otp = null;
         user.otpExpiry = null;

         const newOtp = uuidv4().slice(0,4)
         user.otp = newOtp
        const otpExpiry = Date.now() + 60000
         user.otpExpiry = otpExpiry
         
         const returnSendEmail = await sendEmailOTP(user.email,newOtp)
         await user.save()

          res.status(200).json({
        "status":"true",
        "message": "Otp resent"
       })
     } catch (error) {
        res.status(400).json({
        "status":"false",
        "message": error.message
       })
     }
}

const loginController = async(req,res) => {
     try {
        const data = req.body

         const user = await User.findOne({email:data.email})

         
         
     
         if(!user){
           return res.status(404).json({
                "status":"false",
                "message":"Invalid credintialsss"
            })
         }

   

        //  const isMatchedPassword = await bcrypt.compare(data.password, user.password);

        // console.log(isMatchedPassword);
                 

         // accounts created earlier have plain text passwords: accept once, then hash
         const isHashed = user.password.startsWith("$2")
         const matched = isHashed
             ? await bcrypt.compare(String(data.password), user.password)
             : data.password === user.password

         if(!matched){
           return res.status(400).json({
            "status":"false",
            "message":"Invalid credintials",
        })
         }

         if(!isHashed){
             user.password = await bcrypt.hash(user.password, 10)
             await user.save()
         }

         const token = jwt.sign({
             id:user._id,
             email:user.email 
          },process.env.JWT_SECRET_KEY, { expiresIn: '1h' });




         res.status(200).json({
            "status":"true",
            "message":"User loggedin successfully",
            "token": token
         })
          
     } catch (error) {
         res.status(400).json({
            "status":"false",
            "message": error.message
        })
     }
}



const verifyOtpController = async(req,res) => {
         try {
            const data = req.body

            const user = await User.findOne({email:data.email})

            if(!user){
               return res.status(404).json({
                    "status":"false",
                    "message":"user not found"
                })
            }

            //  if(user.otpExpiry < Date.now()){
            //     return res.status(400).json({
            //         "status":"false",
            //         "message":"Otp expired"
            //     })
            // }

            if(user.otp != data.otp){
               return res.status(400).json({
                    "status":"false",
                    "message":"wrong otp"
                })
            }
            

            user.otp = null;
            user.otpExpiry = null;
           
            user.isEmailVerified = true;
             await user.save()


            res.status(200).json({
                "status":"true",
                "message":"verify"
            })
         } catch (error) {
              res.status(400).json({
            "status":"false",
            "message": error.message
        })
         }
}

const forgotPasswordController = async(req,res) => {
    

    
}






export {signupController, resendOtpController,loginController,verifyOtpController,forgotPasswordController}