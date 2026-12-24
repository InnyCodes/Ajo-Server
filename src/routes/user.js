import { Router } from "express";
import { logInUser, registerUser } from "../controllers/user.js";
import  checkAuth  from "../middleware/checkAuth.js"
import { validate } from "../middleware/validator.js";
import { mockVerifyKYC } from "../middleware/mockVerifyKYC.js";

const route = Router();

route.post("/register", registerUser, validate , registerUser )
route.post("/login", logInUser, validate ,logInUser)
route.post("/kyc/mock-verify", checkAuth, mockVerifyKYC)

export default route;