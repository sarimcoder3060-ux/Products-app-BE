import Product from "../models/productModel.js"

const productController = async(req , res) => {
    try {
        const data = req.body

        if(!data){
             res.status(400).json({
            "status":"false",
            "message":"enter details"
        })
        }

        const product = new Product(data)
       await product.save()
       
  
        res.status(200).json({
            "status":"true",
            "message":"product added"
        })
    } catch (error) {
        res.status(400).json({
            "status":"false",
            "message":error.message
        })
    }
}

const getProductsController = async(req,res) => {
     try {
        const allProducts = await Product.find()

        res.status(200).json({
            "status":"true",
            "message": allProducts
        })
     } catch (error) {
        res.status(200).json({
            "status":"false",
            "message":error.message
        })
     }
}

export {productController,getProductsController}