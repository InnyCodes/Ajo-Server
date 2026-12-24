import { envConfig } from "../config.js/envConfig.js"
import User from "../models/user.js"

export const mockVerifyKYC = async(req, res ) => {
    try {
        if (envConfig.nodeEnv === "production") {
            return res.status(404).json({ status: false, message: "Not found" })
        }
        const user = await User.findByIdAndUpdate(
            req.user.userId,
            { kycStatus: "verified"},
            { new: true}
        ).select("kycStatus");

        if (!user) {
            return res.status(404).json({status: false, message: "User not Found"})
        }
        return res.status(200).json({
            status:true,
            message: "KYC marked as Verified (mock)",
            kycStatus: user.kycStatus
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            status: false,
            message: error.message
        })
    }
}