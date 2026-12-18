import mongoose from "mongoose"
import { envConfig } from "./envConfig.js";

export const connectDB = async () => {
    try {
        const db =  await mongoose.connect(envConfig.mongodb.url)
        if (db) {
            console.log("MongoDB connected sucessfully!");
        }
    } catch (error) {
        console.log(error.message);
    }
}