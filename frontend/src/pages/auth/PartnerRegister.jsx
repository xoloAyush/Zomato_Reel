import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

export default function PartnerRegister() {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const name = e.target.partnerName.value;
    const contactName = e.target.contactName.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const address = e.target.address.value;
    const phone = e.target.nphone.value;

    try {
      const response = await axios.post(
        "http://localhost:3000/api/auth/food-partner/register",
        { name, contactName, email, password, address, phone },
        { withCredentials: true }
      );

      console.log(response.data);
      navigate("/create-food"); // redirect after registration
    } catch (error) {
      console.error("Partner registration failed:", error.response?.data || error.message);
      alert(error.response?.data?.message || "Registration failed!");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
      <div className="w-full max-w-md p-6 bg-white rounded-2xl shadow-lg dark:bg-gray-800">
        <h1 className="text-2xl font-bold text-center text-gray-900 dark:text-white">
          Food Partner Register
        </h1>
        <p className="mt-2 text-sm text-center text-gray-600 dark:text-gray-400">
          Register as a partner
        </p>

        {/* ✅ Added onSubmit */}
        <form autoComplete="off" className="mt-6 space-y-4" onSubmit={handleSubmit}>
          {/* Partner Name */}
          <div>
            <label
              htmlFor="partner-name"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Partner Name
            </label>
            <input
              type="text"
              id="partner-name"
              name="partnerName"
              placeholder="Business or Partner Name"
              required
              className="w-full px-4 py-2 mt-1 border rounded-lg bg-gray-50 dark:bg-gray-700 
                         border-gray-300 dark:border-gray-600 
                         text-gray-900 dark:text-white 
                         focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Contact Name */}
          <div>
            <label
              htmlFor="contact-name"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Contact Name
            </label>
            <input
              type="text"
              id="contact-name"
              name="contactName"
              placeholder="Owner/Manager Name"
              required
              className="w-full px-4 py-2 mt-1 border rounded-lg bg-gray-50 dark:bg-gray-700 
                         border-gray-300 dark:border-gray-600 
                         text-gray-900 dark:text-white 
                         focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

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

          {/* Address */}
          <div>
            <label
              htmlFor="partner-address"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Address
            </label>
            <textarea
              id="partner-address"
              name="address"
              placeholder="Business Address"
              required
              autoComplete="off"
              rows="3"
              className="w-full px-4 py-2 mt-1 border rounded-lg bg-gray-50 dark:bg-gray-700 
                         border-gray-300 dark:border-gray-600 
                         text-gray-900 dark:text-white 
                         focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>
          </div>

          {/* Phone */}
          <div>
  <label
    htmlFor="partner-phone"
    className="block text-sm font-medium text-gray-700 dark:text-gray-300"
  >
    Phone
  </label>
  <input
    type="tel"
    id="partner-phone"
    name="nphone"
    placeholder="9876543210"   // ✅ simple 10-digit format
    autoComplete="new-phone"
    required
    pattern="^[0-9]{10}$"      // ✅ only 10 digits, no +91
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
            Register
          </button>
        </form>

        {/* Link */}
        <div className="mt-4 text-sm text-center text-gray-600 dark:text-gray-400">
          Already a partner?{" "}
          <Link
            to="/food-partner/login"
            className="font-medium text-blue-600 hover:underline dark:text-blue-400"
          >
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}
