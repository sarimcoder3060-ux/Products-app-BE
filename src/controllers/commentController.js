import Comment from "../models/commentModel.js"
import Product from "../models/productModel.js"
import User from "../models/userModel.js"
import { handle, send } from "./productController.js"

const addCommentController = handle(async (req, res) => {
    if (!await Product.exists({ _id: req.params.id })) return send(res, 404, "product not found")

    const comment = await Comment.create({ product: req.params.id, user: req.user.id, text: req.body?.text })
    await Product.updateOne({ _id: req.params.id }, { $inc: { commentsCount: 1 } })
    send(res, 201, "comment added", { comment })
})

const getCommentsController = handle(async (req, res) => {
    const comments = await Comment.find({ product: req.params.id })
        .populate("user", "username")
        .sort({ createdAt: -1 })
    send(res, 200, comments)
})

const updateCommentController = handle(async (req, res) => {
    const comment = await Comment.findOne({ _id: req.params.commentId, user: req.user.id })
    if (!comment) return send(res, 404, "comment not found")

    comment.text = req.body?.text
    await comment.save()
    send(res, 200, "comment updated", { comment })
})

// owner or admin can delete
const deleteCommentController = handle(async (req, res) => {
    const comment = await Comment.findById(req.params.commentId)
    if (!comment) return send(res, 404, "comment not found")

    const user = await User.findById(req.user.id)
    if (!comment.user.equals(req.user.id) && user?.role !== "admin") return send(res, 403, "You don't have permissions")

    await comment.deleteOne()
    await Product.updateOne({ _id: comment.product }, { $inc: { commentsCount: -1 } })
    send(res, 200, "comment deleted")
})

export { addCommentController, getCommentsController, updateCommentController, deleteCommentController }
