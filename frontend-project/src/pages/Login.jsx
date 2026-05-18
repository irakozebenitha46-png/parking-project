import { useState } from "react";
import api from "../services/api";

export default function Login() {
  const [data, setData] = useState({});

  const login = async () => {
    await api.post("/auth/login", data);
    alert("Login successful");
  };

  return (
    <div className="flex justify-center mt-20">
      <div className="p-5 shadow-lg w-80">
        <h2 className="text-xl mb-4">Login</h2>

        <input
          className="border p-2 w-full mb-2"
          placeholder="Username"
          onChange={(e) => setData({ ...data, username: e.target.value })}
        />

        <input
          type="password"
          className="border p-2 w-full mb-2"
          placeholder="Password"
          onChange={(e) => setData({ ...data, password: e.target.value })}
        />

        <button
          onClick={login}
          className="bg-blue-500 text-white p-2 w-full"
        >
          Login
        </button>
      </div>
    </div>
  );
}