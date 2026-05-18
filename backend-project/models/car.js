import mongoose from "mongoose";

const CarSchema = new mongoose.Schema({
    PlateNumber: String,
    DriverName: String,
    PhoneNumber: String
});

export default mongoose.model("Car", CarSchema);