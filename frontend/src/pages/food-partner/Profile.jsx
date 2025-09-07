import React, { useRef } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const Profile = () => {
    const { id } = useParams();

    const [profile, setProfile] = useState(null);
    const [videos, setVideos] = useState([]);

    useEffect(() => {
        axios.get(`http://localhost:3000/api/food-partner/${id}`, { withCredentials: true })
            .then((response) => {
                setProfile(response.data.foodPartner);
                setVideos(response.data.foodPartner.foodItems || []);
            })
        }, [id]);

  const videoRefs = useRef([]);

  const handleVideoClick = (idx) => {
    const video = videoRefs.current[idx];
    if (video) {
      if (video.paused) {
        video.muted = false;
        video.play().catch((err) => console.error("Play failed:", err));
      } else {
        video.pause();
      }
    }
  };

  // Example videos (replace with backend API data)
  // const videos = [
  //   "https://www.w3schools.com/html/mov_bbb.mp4",
  //   "https://www.w3schools.com/html/movie.mp4",
  //   "https://www.w3schools.com/html/mov_bbb.mp4",
  //   "https://www.w3schools.com/html/movie.mp4",
  //   "https://www.w3schools.com/html/mov_bbb.mp4",
  //   "https://www.w3schools.com/html/movie.mp4",
  // ];

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-4">
      {/* Top Profile Section */}
      <div className="w-full max-w-md bg-gray-800 rounded-2xl p-6 mb-6 shadow-lg">
        <div className="flex items-center gap-4 mb-6">
          {/* Profile Image */}
          
          <div className="w-20 h-20 bg-gray-600 rounded-full shadow-md flex items-center justify-center text-xl font-bold">
            <img src="https://i.pinimg.com/736x/90/cc/e1/90cce108d85de198200d065faa919761.jpg" alt="Profile" className="w-full h-full object-cover rounded-full" />
          </div>

          {/* Business Info */}
          <div>
            <h2 className="text-xl font-bold text-gray-100">
                {profile?.name || "Loading..."}
                </h2>
            <p className="text-xs mt-1 bg-gray-700 text-gray-200 px-3 py-1 rounded-full inline-block shadow">
               {profile?.address || "Fetching address..."}
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 text-center">
          <div className="bg-gray-700 rounded-xl py-3 shadow">
            <p className="font-bold text-2xl text-white">43</p>
            <p className="text-sm text-gray-300">Total Meals</p>
          </div>
          <div className="bg-gray-700 rounded-xl py-3 shadow">
            <p className="font-bold text-2xl text-white">15K</p>
            <p className="text-sm text-gray-300">Customer Served</p>
          </div>
        </div>
      </div>

      {/* Video Grid */}
      <div className="grid grid-cols-2 gap-4 w-full max-w-md">
        {videos.map((src, idx) => (
          <div
            key={src._id}
            className="relative group rounded-xl overflow-hidden shadow-lg bg-gray-800"
          >
            <video
              ref={(el) => (videoRefs.current[idx] = el)}
              src={src.video}
              className="w-full h-60 object-cover cursor-pointer transition-transform duration-200 group-hover:scale-105"
              preload="metadata"
              muted
              loop
              playsInline
              onClick={() => handleVideoClick(idx)}
            />
            {/* Play Icon Overlay */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="text-3xl text-white">▶</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Profile;
