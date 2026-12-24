import dotenv from "dotenv";
dotenv.config();

export const envConfig = {
    port: process.env.PORT,
    mongodb:{
        url: process.env.MONGODB_URL
    },
    bcrypt: {
    saltRounds: process.env.SALT_ROUNDS
    },
    jwt: {
        secret: process.env.JWT_SECRET_KEY,
        expiresIn: process.env.JWT_EXPIRY
    },
    nodeEnv: process.env.NODE_ENV,
}