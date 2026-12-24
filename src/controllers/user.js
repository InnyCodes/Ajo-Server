import User from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"; 
import { envConfig } from "../config.js/envConfig.js";


export const registerUser = async (req,res) => {
    try {
        const { firstName , lastName, email, password} = req.body
        const existingUser = await User.findOne({email});
        if(existingUser) {
            return res
            .status(409)
            .json({ status: false, message: "An account with this email already exists." });
        }
        const saltRounds = Number(envConfig.bcrypt.saltRounds);
        const hashedPassword = await bcrypt.hash(password, saltRounds);
        const role = "user";
        const kycStatus = "unverified";
        const trustScore = 0;
        const user = await User.create({
            firstName,
            lastName,
            email,
            password: hashedPassword,
            role,
            kycStatus,
            trustScore
        })
       
        return res.status(201).json({
            status: true,
            message: "Account Created Successfully"
        })
    } catch (error) {
        if (error.code === 11000 && error.keyPattern?.email) {
            return res.status(409).json({ status: false, message: "Email already exists" });
        }
        console.log(error);
        return res.status(500).json({status: false, message: error.message})
    }
}

export const logInUser = async (req,res) => {
    try {
        const { email, password } = req.body;

        const existingUser = await User.findOne({ email: email.toLowerCase().trim() })

        if (!existingUser) {
            return res
            .status(401)
            .json({ status: false, message: "Invalid Credentials" })
        }

        const isPasswordValid = await bcrypt.compare(password, existingUser.password);

        if (!isPasswordValid) {
            return res
            .status(401)
            .json({ status: false, message: "Invalid Credentials" })
        }

        const token = jwt.sign(
            { userId: existingUser._id, role: existingUser.role },
            envConfig.jwt.secret,
            { expiresIn: envConfig.jwt.expiresIn }
        )

        return res.status(200).json({
            status: true,
            message: "Login Successful",
            token
        })

    } catch (error) {
        console.log(error);
        return res.status(500).json({ status: false, message: error.message })
    }
}