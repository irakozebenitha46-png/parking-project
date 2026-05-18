import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="bg-blue-600 text-white p-3 flex gap-4">
      <Link to="/car">Car</Link>
      <Link to="/car/dashboard">Dashboard</Link> {/* ✅ ADD THIS */}
      <Link to="/slot">Slot</Link>
      <Link to="/record">Record</Link>
      <Link to="/payment">Payment</Link>
      <Link to="/reports">Reports</Link>
      <Link to="/">Logout</Link>
    </div>
  );
}