import express from "express";
import Car from "../models/Car.js";

const router = express.Router();

// CREATE CAR
router.post("/", async (req, res) => {
    try {
        const car = await Car.create(req.body);
        res.json(car);
    } catch (error) {
        res.status(500).json({
            message: "Error creating car",
            error: error.message
        });
    }
});

// GET ALL CARS
router.get("/", async (req, res) => {
    try {
        const data = await Car.find();
        res.json(data);
    } catch (error) {
        res.status(500).json({
            message: "Error fetching cars",
            error: error.message
        });
    }
});

// UPDATE CAR (PUT)
router.put("/:id", async (req, res) => {
    try {
        const updated = await Car.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(updated);
    } catch (error) {
        res.status(500).json({
            message: "Error updating car",
            error: error.message
        });
    }
});

// DELETE CAR
router.delete("/:id", async (req, res) => {
    try {
        await Car.findByIdAndDelete(req.params.id);

        res.json({
            message: "Car deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            message: "Error deleting car",
            error: error.message
        });
    }
});

export default router;