import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

export default function PartnerLogin() {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;

    try {
      const response = await axios.post(
        "http://localhost:3000/api/auth/food-partner/login",
        { email, password },
        { withCredentials: true }
      );

      console.log("Partner login success:", response.data);
      navigate("/create-food"); // redirect after login
    } catch (error) {
      console.error("Partner login failed:", error.response?.data || error.message);
      alert(error.response?.data?.message || "Login failed!");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
      <div className="w-full max-w-md p-6 bg-white rounded-2xl shadow-lg dark:bg-gray-800">
        <h1 className="text-2xl font-bold text-center text-gray-900 dark:text-white">
          Food Partner Login
        </h1>
        <p className="mt-2 text-sm text-center text-gray-600 dark:text-gray-400">
          Login to your partner account
        </p>

        {/* ✅ Added onSubmit */}
        <form autoComplete="off" className="mt-6 space-y-4" onSubmit={handleSubmit}>
          {/* Email */}
          <div>
            <label
              htmlFor="partner-email"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Email
            </label>
            <input
              type="email"
              id="partner-email"
              name="email"
              placeholder="partner@example.com"
              required
              className="w-full px-4 py-2 mt-1 border rounded-lg bg-gray-50 dark:bg-gray-700 
                         border-gray-300 dark:border-gray-600 
                         text-gray-900 dark:text-white 
                         focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="partner-password"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Password
            </label>
            <input
              type="password"
              id="partner-password"
              name="password"
              placeholder="Enter password"
              required
              className="w-full px-4 py-2 mt-1 border rounded-lg bg-gray-50 dark:bg-gray-700 
                         border-gray-300 dark:border-gray-600 
                         text-gray-900 dark:text-white 
                         focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full px-4 py-2 font-semibold text-white bg-blue-600 rounded-lg 
                       hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Login
          </button>
        </form>

        {/* Link */}
        <div className="mt-4 text-sm text-center text-gray-600 dark:text-gray-400">
          Not a partner?{" "}
          <Link
            to="/food-partner/register"
            className="font-medium text-blue-600 hover:underline dark:text-blue-400"
          >
            Register
          </Link>
        </div>
      </div>
    </div>
  );
}
