import { useEffect, useState } from "react";
import api from "../services/api";

export default function Reports() {
  const [data, setData] = useState([]);

  useEffect(() => {
    api.get("/report/daily").then((res) => setData(res.data));
  }, []);

  return (
    <div className="p-5">
      <h2 className="text-xl mb-3">Daily Report</h2>

      <table className="border w-full">
        <thead>
          <tr className="bg-gray-200">
            <th>Plate</th>
            <th>Entry</th>
            <th>Exit</th>
            <th>Amount</th>
          </tr>
        </thead>

        <tbody>
          {data.map((item, i) => (
            <tr key={i} className="border">
              <td>{item.record?.PlateNumber}</td>
              <td>{item.record?.EntryTime}</td>
              <td>{item.record?.ExitTime}</td>
              <td>{item.AmountPaid}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}