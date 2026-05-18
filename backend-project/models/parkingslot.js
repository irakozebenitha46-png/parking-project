import mongoose from "mongoose";

const SlotSchema = new mongoose.Schema({
    SlotNumber: String,
    SlotStatus: String
});

export default mongoose.model("ParkingSlot", SlotSchema);