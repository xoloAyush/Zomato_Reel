import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";


export default function UserRegister() {

  const navigate = useNavigate();

    const handleSubmit = async (e) => {
  e.preventDefault();

  const fullname = e.target.username.value; // ✅ match backend field name
  const email = e.target.email.value;
  const password = e.target.password.value;

  
    const response = await axios.post(
      "http://localhost:3000/api/auth/register",
      { fullname, 
        email, 
        password },  // ✅ correct payload
      { withCredentials: true }
    );
    // alert("User registered successfully!");

    console.log(response.data);

    navigate('/');
  
};


  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900 p-3 ">
      
      <div className="w-full max-w-md p-6 bg-white rounded-2xl shadow-lg dark:bg-gray-800 min-h-[500px]">
        <h1 className="text-2xl font-bold text-center text-gray-900 dark:text-white">
          User Sign Up
        </h1>
        <p className="mt-2 text-sm text-center text-gray-600 dark:text-gray-400">
          Create your user account
        </p>

        <form autoComplete="off" className="mt-6  space-y-6" onSubmit={handleSubmit}>
          {/* Email */}
          <div>
            <label
              htmlFor="user-email"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Email
            </label>
            <input
              type="email"
              id="user-email"
              name="email"
              placeholder="you@example.com"
              required
              className="w-full px-4 py-2 mt-1 border rounded-lg bg-gray-50 dark:bg-gray-700
                         border-gray-300 dark:border-gray-600
                         text-gray-900 dark:text-white
                         focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Username */}
          <div>
            <label
              htmlFor="user-username"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Username
            </label>
            <input
              type="text"
              id="user-username"
              name="username"
              placeholder="Choose a username"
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
              htmlFor="user-password"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Password
            </label>
            <input
              type="password"
              id="user-password"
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
            Register
          </button>
        </form>

        {/* Link */}
        <div className="mt-4 text-sm text-center text-gray-600 dark:text-gray-400">
          Already have an account?{" "}
          <Link
  to="/user/login"
  className="font-medium text-blue-600 hover:underline dark:text-blue-400"
>
  Login
</Link>
        </div>
      </div>
    </div>
  );
}
