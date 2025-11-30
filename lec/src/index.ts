import express, { Request, Response } from "express"
import connectToDB from "./db.config"

import productRouter from "./products/products.controller"

const app = express()

app.use(express.json())

app.get("/", (req: Request, res: Response) => {

    res.send("Hello World")
})
app.use("/products", productRouter)

connectToDB().then(() => {
    app.listen(3000, () => {

        console.log("Server started on http://localhost:3000")
    })
}).catch(() => { console.log("error starting the server") })


// image url imena ravi ver mivxvdi ra xdeboda yvealanairi ai shevawuxe ver mivudeqi saboloo pasuxs 