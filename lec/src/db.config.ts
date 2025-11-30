import mongoose from "mongoose"




import "dotenv/config"

export default async function connectToDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI || "")
    } catch (error) {
        console.log("eror connecting to db")


        console.log(error)
    }
}