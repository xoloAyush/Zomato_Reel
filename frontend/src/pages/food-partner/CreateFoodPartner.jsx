import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const CreateFoodPartner = () => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    videoFile: null,
    videoUrl: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = new FormData();
      data.append("name", formData.name);
      data.append("description", formData.description);

      if (formData.videoFile) {
        data.append("helloVideo", formData.videoFile); // backend expects `req.file`
      } else if (formData.videoUrl) {
        data.append("helloVideo", formData.videoUrl); // backend can handle URL
      }

      const response = await axios.post(
        "http://localhost:3000/api/food",
        data,
        {
          withCredentials: true, // ✅ sends the auth cookie
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log("Upload success:", response.data);
      alert("Food item created successfully!");
    } catch (err) {
      console.error("Upload failed:", err.response?.data || err.message);
      alert("Error: " + (err.response?.data?.message || "Upload failed"));
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 p-6">
      <div className="w-full max-w-lg bg-gray-800 rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-white mb-6 text-center">
          Create Food Item
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5" autoComplete="off">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Food Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter food name"
              className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white placeholder-gray-400 border border-gray-600 focus:ring-2 focus:ring-indigo-500 outline-none"
              required
              autoComplete="off"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Write description..."
              rows="3"
              className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white placeholder-gray-400 border border-gray-600 focus:ring-2 focus:ring-indigo-500 outline-none"
              autoComplete="off"
            />
          </div>

          {/* Video Upload Option */}
          <div className="space-y-3">
            <p className="text-gray-300 text-sm font-medium">Video Source</p>

            {/* File Upload */}
            <input
              type="file"
              name="videoFile"
              accept="video/*"
              onChange={handleChange}
              className="w-full text-gray-300 file:mr-4 file:py-2 file:px-4 
                         file:rounded-lg file:border-0 
                         file:text-sm file:font-semibold 
                         file:bg-indigo-600 file:text-white 
                         hover:file:bg-indigo-500"
            />

            <div className="text-center text-gray-400">— OR —</div>

            {/* Video URL */}
            <input
              type="url"
              name="videoUrl"
              value={formData.videoUrl}
              onChange={handleChange}
              placeholder="Paste video URL"
              className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white placeholder-gray-400 border border-gray-600 focus:ring-2 focus:ring-indigo-500 outline-none"
              autoComplete="off"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            onClick={()=> navigate('/')}
            className="w-full py-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition"
          >
            Create
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateFoodPartner;
