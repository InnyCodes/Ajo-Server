import User from "../models/user.js";

const requireVerified = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id).select("kycStatus");
        if (!user) {
            return res.status(401).json({ status: false, message: "User no longer exists" });
        }
        if (user.kycStatus !== "verified") {
            return res.status(403).json({ status: false, message: "KYC verification is required" });
        }
        next();
    } catch (error) {
        return res.status(500).json({ status: false, message: error.message });
    }
}