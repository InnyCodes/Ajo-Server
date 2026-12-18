import { Router } from "express";

const route = Router();

route.get("/", (req,res) => {
    return res
    .status(200)
    .json({
        status: "success",
        message: "Server is healthy"
    })
})

export default route;