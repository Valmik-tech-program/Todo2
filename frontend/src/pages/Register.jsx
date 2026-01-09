import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../api/axios";
import {
  UserIcon,
  EnvelopeIcon,
  EyeIcon,
} from "@heroicons/react/24/outline";

export default function Register() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await axios.post("/auth/register", formData);
      navigate("/login");
    } catch (err) {
      setError(err.response?.data || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#0C172C] to-[#081225] px-4 sm:px-6 lg:px-8">

      <div className="w-full max-w-md bg-transparent text-white">

        <h1 className="text-2xl sm:text-3xl font-semibold text-purple-400 mb-8 sm:mb-10 text-center">
          Create an account
        </h1>

        {error && (
          <div className="mb-4 text-red-400 text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>

        {/* Full Name */}
        <div className="mb-6 sm:mb-8 relative">
          <label className="text-sm block mb-2">Full Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter name"
            value={formData.name}
            onChange={handleChange}
            className="w-full bg-transparent border-b border-gray-500 focus:border-white py-3 pr-10 outline-none text-base"
            required
          />
          <UserIcon className="w-5 h-5 absolute right-1 bottom-3 text-gray-400" />
        </div>

        {/* Email */}
        <div className="mb-6 sm:mb-8 relative">
          <label className="text-sm block mb-2">Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter email"
            value={formData.email}
            onChange={handleChange}
            className="w-full bg-transparent border-b border-gray-500 focus:border-white py-3 pr-10 outline-none text-base"
            required
          />
          <EnvelopeIcon className="w-5 h-5 absolute right-1 bottom-3 text-gray-400" />
        </div>

        {/* Password */}
        <div className="mb-6 sm:mb-8 relative">
          <label className="text-sm block mb-2">Password</label>
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Enter password"
            value={formData.password}
            onChange={handleChange}
            className="w-full bg-transparent border-b border-gray-500 focus:border-white py-3 pr-10 outline-none text-base"
            required
          />
          <EyeIcon
            onClick={() => setShowPassword(!showPassword)}
            className="w-5 h-5 absolute right-1 bottom-3 text-gray-400 cursor-pointer"
          />
        </div>

     

        {/* Register Button */}
        <div className="flex justify-center">
          <button 
            type="submit" 
            disabled={loading}
            className="w-full sm:w-40 py-3 rounded bg-purple-600 hover:bg-purple-500 transition font-medium disabled:opacity-50 text-base"
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </div>

        </form>

        {/* Login Link */}
        <p className="mt-6 sm:mt-8 text-sm text-gray-300 text-center">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-purple-400 cursor-pointer hover:underline"
          >
            Login here
          </span>
        </p>

      </div>
    </div>
  );
}
