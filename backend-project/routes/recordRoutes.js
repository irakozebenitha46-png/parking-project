import express from "express";
import ParkingRecord from "../models/ParkingRecord.js";

const router = express.Router();

// CREATE
router.post("/", async (req, res) => {
    const data = await ParkingRecord.create(req.body);
    res.json(data);
});

// READ
router.get("/", async (req, res) => {
    const data = await ParkingRecord.find()
        .populate("CarId")
        .populate("SlotId");

    res.json(data);
});

// UPDATE
router.put("/:id", async (req, res) => {
    const data = await ParkingRecord.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );
    res.json(data);
});

// DELETE
router.delete("/:id", async (req, res) => {
    await ParkingRecord.findByIdAndDelete(req.params.id);
    res.json("Deleted");
});

export default router;