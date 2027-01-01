import express from 'express'
import { updateUserController, usersController } from '../controllers/usersController.js'
import { verifyUser } from '../middlewares/middleware.js'


const usersRoute = express.Router()

usersRoute.get("/getme",verifyUser,usersController)
usersRoute.put("/update",verifyUser,updateUserController)

export {usersRoute}