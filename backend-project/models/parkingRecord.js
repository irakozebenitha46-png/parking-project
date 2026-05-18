import mongoose from "mongoose";

const RecordSchema = new mongoose.Schema({
    EntryTime: Date,
    ExitTime: Date,
    Duration: Number,
    CarId: { type: mongoose.Schema.Types.ObjectId, ref: "Car" },
    SlotId: { type: mongoose.Schema.Types.ObjectId, ref: "ParkingSlot" }
});

export default mongoose.model("ParkingRecord", RecordSchema);