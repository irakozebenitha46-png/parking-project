import { useState } from "react";
import api from "../services/api";

export default function Payment() {
  const [data, setData] = useState({});
  const [bill, setBill] = useState(null);

  const pay = async () => {
    const res = await api.post("/payment", data);
    setBill(res.data.AmountPaid);
  };

  return (
    <div className="p-5">
      <h2 className="text-xl">Payment</h2>

      <input
        className="border p-2 m-2"
        placeholder="Record ID"
        onChange={(e) => setData({ ...data, RecordID: e.target.value })}
      />

      <input
        type="datetime-local"
        className="border p-2 m-2"
        onChange={(e) => setData({ ...data, EntryTime: e.target.value })}
      />

      <input
        type="datetime-local"
        className="border p-2 m-2"
        onChange={(e) => setData({ ...data, ExitTime: e.target.value })}
      />

      <button className="bg-red-500 text-white p-2" onClick={pay}>
        Generate Bill
      </button>

      {bill && (
        <div className="mt-3 p-3 bg-gray-200">
          Total: {bill} RWF
        </div>
      )}
    </div>
  );
}