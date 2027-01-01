import express from 'express'
import mongoose from 'mongoose'
import { productController, getProductsController, getProductController, updateProductController, deleteProductController, toggleLikeController, rateProductController } from '../controllers/productController.js'
import { addCommentController, getCommentsController, updateCommentController, deleteCommentController } from '../controllers/commentController.js'
import { adminAuthority, verifyUser } from '../middlewares/middleware.js'

const productRoute = express.Router()

// reject invalid ids early
const checkId = (req, res, next, id) =>
    mongoose.isValidObjectId(id) ? next() : res.status(400).json({ status: "false", message: "invalid id" })
productRoute.param("id", checkId)
productRoute.param("commentId", checkId)

productRoute.post("/create", verifyUser, adminAuthority, productController)
productRoute.get("/all", getProductsController)

productRoute.put("/comments/:commentId", verifyUser, updateCommentController)
productRoute.delete("/comments/:commentId", verifyUser, deleteCommentController)

productRoute.get("/:id", getProductController)
productRoute.put("/:id", verifyUser, adminAuthority, updateProductController)
productRoute.delete("/:id", verifyUser, adminAuthority, deleteProductController)

productRoute.post("/:id/like", verifyUser, toggleLikeController)
productRoute.post("/:id/rate", verifyUser, rateProductController)
productRoute.get("/:id/comments", getCommentsController)
productRoute.post("/:id/comments", verifyUser, addCommentController)

export { productRoute }
