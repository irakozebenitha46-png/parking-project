import { useNavigate } from "react-router-dom";

export default function CarDashboard() {
  const navigate = useNavigate();

  // dummy stats (replace later with backend data)
  const stats = {
    totalCars: 25,
    parkedCars: 12,
    availableSlots: 8,
    totalPayments: 15,
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">🚗 Parking System Dashboard</h1>

      {/* STATS CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-blue-100 p-4 rounded shadow">
          <h2 className="text-sm text-gray-600">Total Cars</h2>
          <p className="text-2xl font-bold">{stats.totalCars}</p>
        </div>

        <div className="bg-green-100 p-4 rounded shadow">
          <h2 className="text-sm text-gray-600">Parked Cars</h2>
          <p className="text-2xl font-bold">{stats.parkedCars}</p>
        </div>

        <div className="bg-yellow-100 p-4 rounded shadow">
          <h2 className="text-sm text-gray-600">Available Slots</h2>
          <p className="text-2xl font-bold">{stats.availableSlots}</p>
        </div>

        <div className="bg-purple-100 p-4 rounded shadow">
          <h2 className="text-sm text-gray-600">Payments</h2>
          <p className="text-2xl font-bold">{stats.totalPayments}</p>
        </div>
      </div>

      {/* QUICK ACTIONS */}
      <h2 className="text-xl font-semibold mb-3">Quick Actions</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          onClick={() => navigate("/car")}
          className="bg-blue-600 text-white p-3 rounded hover:bg-blue-700"
        >
          ➕ Manage Cars
        </button>

        <button
          onClick={() => navigate("/slot")}
          className="bg-green-600 text-white p-3 rounded hover:bg-green-700"
        >
          🅿️ Manage Slots
        </button>

        <button
          onClick={() => navigate("/record")}
          className="bg-gray-700 text-white p-3 rounded hover:bg-gray-800"
        >
          📄 View Records
        </button>

        <button
          onClick={() => navigate("/payment")}
          className="bg-purple-600 text-white p-3 rounded hover:bg-purple-700"
        >
          💳 Payments
        </button>

        <button
          onClick={() => navigate("/reports")}
          className="bg-red-600 text-white p-3 rounded hover:bg-red-700"
        >
          📊 Reports
        </button>
      </div>
    </div>
  );
}