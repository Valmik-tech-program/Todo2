import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import {
  EnvelopeIcon,
  EyeIcon,
} from "@heroicons/react/24/outline";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await api.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate("/");
    } catch (err) {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#0C172C] to-[#081225] px-4 sm:px-6 lg:px-8">

      <div className="w-full max-w-md text-white">

        <h1 className="text-2xl sm:text-3xl font-semibold text-purple-400 mb-8 sm:mb-10 text-center">
          Login
        </h1>

        {/* Email */}
        <div className="mb-6 sm:mb-8 relative">
          <label className="text-sm block mb-2">Email</label>
          <input
            type="email"
            placeholder="Enter email"
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-transparent border-b border-gray-500 focus:border-white py-3 pr-10 outline-none text-base"
          />
          <EnvelopeIcon className="w-5 h-5 absolute right-1 bottom-3 text-gray-400" />
        </div>

        {/* Password */}
        <div className="mb-6 sm:mb-8 relative">
          <label className="text-sm block mb-2">Password</label>
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter password"
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-transparent border-b border-gray-500 focus:border-white py-3 pr-10 outline-none text-base"
          />
          <EyeIcon
            onClick={() => setShowPassword(!showPassword)}
            className="w-5 h-5 absolute right-1 bottom-3 text-gray-400 cursor-pointer"
          />
        </div>

        {/* Login Button */}
        <div className="flex justify-center">
          <button
            onClick={handleLogin}
            className="w-full sm:w-40 py-3 rounded bg-purple-600 hover:bg-purple-500 transition font-medium text-base"
          >
            Login
          </button>
        </div>

        {/* Register Link */}
        <p className="mt-6 sm:mt-8 text-sm text-gray-300 text-center">
          Don’t have an account?{" "}
          <span
            onClick={() => navigate("/register")}
            className="text-purple-400 cursor-pointer hover:underline"
          >
            Register
          </span>
        </p>

      </div>
    </div>
  );
}
