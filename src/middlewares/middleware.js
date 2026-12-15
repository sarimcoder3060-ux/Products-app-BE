import jwt from 'jsonwebtoken'


const verifyUser = async(req,res,next) => {
    try {
       let token = req.headers.authorization && req.headers.authorization.split(" ")[1]

       
       
       if(!token){
           res.status(404).json({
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

export {verifyUser}