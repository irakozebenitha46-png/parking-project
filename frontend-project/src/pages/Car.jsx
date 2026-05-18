import { useState } from "react";
import api from "../services/api";

export default function Car() {
  const [car, setCar] = useState({});

  const submit = async () => {
    await api.post("/car", car);
    alert("Car saved");
  };

  return (
    <div className="p-5">
      <h2 className="text-xl">Car Form</h2>

      <input
        className="border p-2 m-2"
        placeholder="Plate Number"
        onChange={(e) => setCar({ ...car, PlateNumber: e.target.value })}
      />

      <input
        className="border p-2 m-2"
        placeholder="Driver Name"
        onChange={(e) => setCar({ ...car, DriverName: e.target.value })}
      />

      <input
        className="border p-2 m-2"
        placeholder="Phone"
        onChange={(e) => setCar({ ...car, PhoneNumber: e.target.value })}
      />

      <button className="bg-green-500 text-white p-2" onClick={submit}>
        Save
      </button>
    </div>
  );
}