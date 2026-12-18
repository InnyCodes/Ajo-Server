import express, { json }  from "express"
import { envConfig } from "./config.js/envConfig.js";
import { connectDB } from "./config.js/dbConfig.js";
import healthRoutes from "./routes/healthRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";

const port = envConfig.port
const app = express()
app.use(json());

app.get("/", (req,res) =>{
    return res.status(200).send("Welcome to TrustLock Server")
})

app.use("/health", healthRoutes);
app.get("/test-error", (req, res) => {
    throw new Error("Testing centralized error handling");
});

app.use(errorHandler);

connectDB()

app.listen(port, ()=> {
    console.log(`Server is running on port ${port}`);
    
})