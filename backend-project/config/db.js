import mongoose from "mongoose";

const connectDB = async () => {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/PSSMS");
        console.log("✅ MongoDB Connected");
    } catch (error) {
        console.log("❌ Connection Failed:", error.message);
    }
};

export default connectDB;