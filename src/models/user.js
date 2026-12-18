import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
        trim: true,
        minLength: [2, "FirstName must at least be 2 Characters"],
        maxLength: [16, "FirstName must not exceed 16 Characters"]
    },
    lastName: {
        type: String,
        trim: true,
        minlength: [2, "LastName must at least be 2 Characters"],
        maxlength: [16, "LastName must not exceed 16 Characters"]
    },
    email: {
        type: String,
        required: true,
        trim: true,
        unique: true,
        match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please fill a valid email address'],
        lowercase: true
    },
    password: {
        type: String,
        required: [true, "Password is required!"],
        minlength: [8, "Password must be at least 8 character long"]
    },
    role: {
        type: String,
        required: true,
        default: "user",
        enum: ["user", "admin"]
    },
    kycStatus: {
        type: String,
        enum: ["unverified", "verified"],
        default: "unverified"
    },
    trustScore: {
        type: Number,
        default: 0
    }, 
}, { timestamps:true })

const User = mongoose.model("user", userSchema)
export default User