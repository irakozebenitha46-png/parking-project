import mongoose from "mongoose";

const PaymentSchema = new mongoose.Schema({
    AmountPaid: Number,
    PaymentDate: Date,
    ParkingRecordId: { type: mongoose.Schema.Types.ObjectId, ref: "ParkingRecord" }
});

export default mongoose.model("Payment", PaymentSchema);