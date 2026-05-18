import express from "express";
import Payment from "../models/Payment.js";

const router = express.Router();

router.post("/", async (req, res) => {
    const data = await Payment.create(req.body);
    res.json(data);
});

export default router;