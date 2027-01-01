import mongoose from "mongoose";

const commentSchema = new mongoose.Schema({
    product: { type: mongoose.Schema.Types.ObjectId, ref: "product", required: true, index: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
    text: { type: String, required: true, trim: true, maxlength: 500 }
}, { timestamps: true })

const Comment = mongoose.model("comment", commentSchema)
export default Comment
