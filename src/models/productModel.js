import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    description: String,
    category: { type: String, trim: true, lowercase: true },
    brand: { type: String, trim: true },
    stock: { type: Number, default: 0, min: 0 },
    discountPercentage: { type: Number, default: 0, min: 0, max: 100 },
    images: [String],
    tags: [String],
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "user" },
    likes: [{ type: mongoose.Schema.Types.ObjectId, ref: "user" }],
    ratings: [{
        _id: false,
        user: { type: mongoose.Schema.Types.ObjectId, ref: "user" },
        value: { type: Number, min: 1, max: 5 }
    }],
    averageRating: { type: Number, default: 0 },
    commentsCount: { type: Number, default: 0 }
}, {
    timestamps: true,
    toJSON: {
        // send counts instead of the lists of user ids
        transform: (doc, ret) => {
            ret.likesCount = ret.likes?.length || 0
            ret.ratingsCount = ret.ratings?.length || 0
            delete ret.likes
            delete ret.ratings
            return ret
        }
    }
})

const Product = mongoose.model("product", productSchema)
export default Product
