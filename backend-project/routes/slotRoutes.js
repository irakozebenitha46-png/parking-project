import express from "express";
import ParkingSlot from "../models/ParkingSlot.js";

const router = express.Router();

router.post("/", async (req, res) => {
    const data = await ParkingSlot.create(req.body);
    res.json(data);
});

export default router;