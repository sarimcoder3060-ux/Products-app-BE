import express from 'express'
import { signupController,resendOtpController,loginController, verifyOtpController, forgotPasswordController } from '../controllers/authController.js'

const authRoute = express.Router()

authRoute.post("/signup",signupController)
authRoute.post("/login" ,loginController)

authRoute.post("/resend-otp",resendOtpController)
authRoute.post("/verify-otp",verifyOtpController)




export {authRoute}