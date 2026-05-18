import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Login from "./pages/Login";
import Car from "./pages/Car";
import ParkingSlot from "./pages/ParkingSlot";
import ParkingRecord from "./pages/ParkingRecord";
import Payment from "./pages/Payment";
import Reports from "./pages/Reports";

export default function App() {
  return (
    <div>
      <Navbar />

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/car" element={<Car />} />
        <Route path="/slot" element={<ParkingSlot />} />
        <Route path="/record" element={<ParkingRecord />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/reports" element={<Reports />} />
      </Routes>
    </div>
  );
}