import Joi from "joi"

const productSchema = Joi.object({
    title: Joi.string().required(),
    description: Joi.string().required(),
    // imageUrl: Joi.string().uri().required(),
    price: Joi.number().required(),
    category: Joi.string().required()
})

export default productSchema
