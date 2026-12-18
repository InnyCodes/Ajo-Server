import mongoose from "mongoose";
import User from "../models/user";


export const registerUser = async (req,res) => {
    try {
        const { firstName , lastName, email, password} = req.body
        const existingUser = await User.findOne({email});
        if(existingUser) {
            return res
            .status(400)
            .json({ status: false, message: "Invalid Credentials" });
        }

        const user = await User.create({
            firstName,
            lastName,
            email,
            password,
            role, 
            kycStatus,
            trustScore
        })
        return res.status(201).json({
            status: true,
            message: "Account Created Successfully"
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({status: false, message: error.message})
    }
}

export const LogInUser = async (req,res) => {
    try {
        const { email, password } = req.body;

        const existingUser = await User.findOne({ email: email.toLowerCase().trim() })

        if (!existingUser) {
            return res
            .status(401)
            .json({ status: false, message: "Invalid Credentials" })
        }
        
    } catch (error) {
        console.log(error);
        return res.status(500).json({ status: false, message: error.message })
    }
}