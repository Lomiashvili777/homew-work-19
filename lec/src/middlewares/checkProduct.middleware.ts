import { Request, Response, NextFunction } from "express"
import productModel from "../products/products.model"

const checkProductMiddleware = async (req: Request, res: Response, next: NextFunction) => {
    const id = Number(req.params.id)

    const product = await productModel.findOne({ id })
    if (!product) {
        return res.status(404).json({ error: "Product not found" })
    }

    console.log("product is validated")
    next()
}

export default checkProductMiddleware