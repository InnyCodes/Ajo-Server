import dotenv from "dotenv";
dotenv.config();

export const envConfig = {
    port: process.env.PORT,
    mongodb:{
        url: process.env.MONGODB_URL
    }
}