import { useState } from "react";
import api from "../services/api";

export default function ParkingSlot() {
  const [slot, setSlot] = useState({});

  const submit = async () => {
    await api.post("/slot", slot);
    alert("Slot saved");
  };

  return (
    <div className="p-5">
      <h2 className="text-xl">Parking Slot</h2>

      <input
        className="border p-2 m-2"
        placeholder="Slot Number"
        onChange={(e) => setSlot({ ...slot, SlotNumber: e.target.value })}
      />

      <input
        className="border p-2 m-2"
        placeholder="Status"
        onChange={(e) => setSlot({ ...slot, SlotStatus: e.target.value })}
      />

      <button className="bg-blue-500 text-white p-2" onClick={submit}>
        Save
      </button>
    </div>
  );
}