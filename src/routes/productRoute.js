import express from 'express'
import { getProductsController, productController } from '../controllers/productController.js'
import { adminAuthority, verifyUser } from '../middlewares/middleware.js'

const productRoute = express.Router()

productRoute.post("/create",verifyUser,adminAuthority,productController)
productRoute.get("/all",getProductsController)

export {productRoute}

