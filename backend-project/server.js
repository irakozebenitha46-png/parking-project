import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import carRoutes from "./routes/carRoutes.js";

const app = express();
const PORT = 5000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors(

    {
        "orgin":"http://localhost:5173",
        "credentials":true
    }
));
app.use(express.json());

// Routes
app.use("/cars", carRoutes);

// Server start
app.listen(PORT, () => {
    console.log(`server is running on PORT ${PORT}`);
});