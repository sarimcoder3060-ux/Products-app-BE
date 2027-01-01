import mongoose from "mongoose"
import Product from "../models/productModel.js"
import Comment from "../models/commentModel.js"

// only these fields can be set from the request body
const FIELDS = ["name", "price", "description", "category", "brand", "stock", "discountPercentage", "images", "tags"]
const pickFields = (body = {}) => Object.fromEntries(FIELDS.filter(f => body[f] !== undefined).map(f => [f, body[f]]))

const send = (res, code, message, extra = {}) =>
    res.status(code).json({ status: code < 400 ? "true" : "false", message, ...extra })

// shared try/catch
const handle = (fn) => async (req, res) => {
    try {
        await fn(req, res)
    } catch (error) {
        send(res, 400, error.message)
    }
}

const productController = handle(async (req, res) => {
    const product = await Product.create({ ...pickFields(req.body), createdBy: req.user.id })
    send(res, 201, "product added", { product })
})

// ?search=&category=&brand=&minPrice=&maxPrice=&sort=&page=&limit=
const getProductsController = handle(async (req, res) => {
    const { search, category, brand, minPrice, maxPrice, sort } = req.query
    const page = Math.max(parseInt(req.query.page) || 1, 1)
    const limit = Math.min(Math.max(parseInt(req.query.limit) || 20, 1), 100)

    const filter = {}
    if (search) filter.name = { $regex: String(search).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" }
    if (category) filter.category = String(category).toLowerCase()
    if (brand) filter.brand = String(brand)
    if (minPrice || maxPrice) {
        filter.price = {}
        if (minPrice) filter.price.$gte = Number(minPrice)
        if (maxPrice) filter.price.$lte = Number(maxPrice)
    }

    const sorts = { price_asc: { price: 1 }, price_desc: { price: -1 }, rating: { averageRating: -1 }, newest: { createdAt: -1 } }

    const [products, total] = await Promise.all([
        Product.find(filter).sort(sorts[sort] || sorts.newest).skip((page - 1) * limit).limit(limit),
        Product.countDocuments(filter)
    ])

    send(res, 200, products, { total, page, pages: Math.ceil(total / limit) })
})

const getProductController = handle(async (req, res) => {
    const product = await Product.findById(req.params.id)
    if (!product) return send(res, 404, "product not found")
    send(res, 200, product)
})

const updateProductController = handle(async (req, res) => {
    const product = await Product.findByIdAndUpdate(req.params.id, pickFields(req.body), { returnDocument: "after", runValidators: true })
    if (!product) return send(res, 404, "product not found")
    send(res, 200, "product updated", { product })
})

const deleteProductController = handle(async (req, res) => {
    const product = await Product.findByIdAndDelete(req.params.id)
    if (!product) return send(res, 404, "product not found")
    await Comment.deleteMany({ product: product._id })
    send(res, 200, "product deleted")
})

// like if not liked, unlike if already liked
const toggleLikeController = handle(async (req, res) => {
    const product = await Product.findById(req.params.id)
    if (!product) return send(res, 404, "product not found")

    const liked = product.likes.some(id => id.equals(req.user.id))
    const updated = await Product.findByIdAndUpdate(
        product._id,
        liked ? { $pull: { likes: req.user.id } } : { $addToSet: { likes: req.user.id } },
        { returnDocument: "after" }
    )
    send(res, 200, liked ? "product unliked" : "product liked", { likesCount: updated.likes.length })
})

// one rating per user, rating again replaces the old one
const rateProductController = handle(async (req, res) => {
    const value = Number(req.body?.value)
    if (!Number.isInteger(value) || value < 1 || value > 5) return send(res, 400, "value must be 1 to 5")

    const product = await Product.findById(req.params.id)
    if (!product) return send(res, 404, "product not found")

    const existing = product.ratings.find(r => r.user.equals(req.user.id))
    if (existing) existing.value = value
    else product.ratings.push({ user: new mongoose.Types.ObjectId(req.user.id), value })

    const sum = product.ratings.reduce((total, r) => total + r.value, 0)
    product.averageRating = Math.round((sum / product.ratings.length) * 10) / 10
    await product.save({ validateModifiedOnly: true })

    send(res, 200, "rating saved", { averageRating: product.averageRating, ratingsCount: product.ratings.length })
})

export {
    productController, getProductsController, getProductController, updateProductController,
    deleteProductController, toggleLikeController, rateProductController, handle, send
}
