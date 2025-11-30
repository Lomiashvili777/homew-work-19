import { Request, Response } from "express"
import productModel from "./products.model"

const sendError = (res: Response, msg = "something went wrong") =>
    res.status(500).json({ message: msg })

export const getProducts = async (_req: Request, res: Response) => {
    try {
        const products = await productModel.find()
        res.status(200).json({ products })
    } catch {
        sendError(res)
    }
}


export const getProductById = async (req: Request, res: Response) => {
    try {
        const product = await productModel.findOne({ id: Number(req.params.id) })

        if (!product) return res.status(404).json({ error: "Product not found" })
        res.status(200).json({ product })

    } catch {
        sendError(res)
    }
}


export const createProduct = async (req: Request, res: Response) => {
    try {

        const lastProduct = await productModel.findOne().sort({ id: -1 })
        const newId = lastProduct ? Number(lastProduct.id) + 1 : 1

        const newProduct = await productModel.create({
            ...req.body,
            id: newId
        })

        res.status(201).json({ success: true, newProduct })

    } catch (error) {
        console.error(error)
        res.status(500).json({ error: "Failed to create product" })
    }
}

export const updateProduct = async (req: Request, res: Response) => {
    try {
        await productModel.findOneAndUpdate(
            { id: Number(req.params.id) },
            req.body
        )

        res.status(200).json({ message: "Product updated successfully" })

    } catch {
        sendError(res)
    }
}


export const deleteProduct = async (req: Request, res: Response) => {
    try {
        await productModel.findOneAndDelete({ id: Number(req.params.id) })
        res.status(200).json({ message: "Product deleted successfully" })

    } catch {
        sendError(res)
    }
}
