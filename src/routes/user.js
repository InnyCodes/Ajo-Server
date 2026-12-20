import { Router } from "express";
import { logInUser, registerUser } from "../controllers/user";

const route = Router();

route.get("/register", registerUser )
route.post("/login", logInUser)

export default route;