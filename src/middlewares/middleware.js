import jwt from 'jsonwebtoken'
import User from '../models/userModel.js';



const verifyUser = async(req,res,next) => {
    try {
       let token = req.headers.authorization && req.headers.authorization.split(" ")[1]

       
       
       if(!token){
           return res.status(401).json({
               "status":"false",
               "message":"Enter token"
            })
        }
        
        var decodedUser = jwt.verify(token,process.env.JWT_SECRET_KEY );
        
        
        
        req.user = decodedUser
     
        next()

    } catch (error) {
         res.status(400).json({
              "status":"false",
              "message":error.message
        })
    }
}


const adminAuthority = async(req,res,next) => {
     try {
        
        const currentUser = req.user
        
        const user = await User.findOne({email:currentUser.email})
        

        if(user.role != "admin"){
            res.status(200).json({
                "status":"false",
                "message":"You don't have permissions"
            })
        }else{
            next()
        }
        
         
        

     } catch (error) {
         res.status(400).json({
              "status":"false",
              "message":error.message
        })
     }

}

export {verifyUser,adminAuthority}