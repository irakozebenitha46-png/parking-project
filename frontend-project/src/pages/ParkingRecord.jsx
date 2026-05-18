import { useState } from "react";
import api from "../services/api";

export default function ParkingRecord() {
  const [record, setRecord] = useState({});

  const submit = async () => {
    await api.post("/record", record);
    alert("Record saved");
  };

  return (
    <div className="p-5">
      <h2 className="text-xl">Parking Record</h2>

      <input
        className="border p-2 m-2"
        placeholder="Plate Number"
        onChange={(e) => setRecord({ ...record, PlateNumber: e.target.value })}
      />

      <input
        className="border p-2 m-2"
        placeholder="Slot Number"
        onChange={(e) => setRecord({ ...record, SlotNumber: e.target.value })}
      />

      <input
        type="datetime-local"
        className="border p-2 m-2"
        onChange={(e) => setRecord({ ...record, EntryTime: e.target.value })}
      />

      <button className="bg-purple-500 text-white p-2" onClick={submit}>
        Save
      </button>
    </div>
  );
}