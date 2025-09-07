import React, { useRef, useEffect, useState } from "react";
import axios from "axios";
import { useSaved } from "./SavedContext";
import "remixicon/fonts/remixicon.css";
import { Link, useLocation } from "react-router-dom";

const Home = () => {
  const location = useLocation();
  const [videos, setVideos] = useState([]);
  const [mutedStates, setMutedStates] = useState([]);
  const videoRefs = useRef([]);
  const [audioUnlocked, setAudioUnlocked] = useState(false);
  const { saveVideo, toastMessage } = useSaved();

  // Sidebar state
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/food", { withCredentials: true })
      .then((res) => {
        setVideos(res.data.foodItems);
        setMutedStates(res.data.foodItems.map(() => !audioUnlocked));
      })
      .catch(console.error);
  }, [audioUnlocked]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = videoRefs.current.indexOf(entry.target);
          const video = videoRefs.current[idx];
          if (!video) return;

          if (entry.isIntersecting) {
            video.play().catch(() => {});
            video.muted = !audioUnlocked;
            if (audioUnlocked) video.volume = 1;

            setMutedStates((prev) =>
              prev.map((_, i) => (i === idx ? !audioUnlocked : true))
            );

            videoRefs.current.forEach((v, i) => {
              if (v && i !== idx) {
                v.pause();
                v.muted = true;
              }
            });
          }
        });
      },
      { threshold: 0.6 }
    );

    videoRefs.current.forEach((v) => v && observer.observe(v));
    return () => {
      videoRefs.current.forEach((v) => v && observer.unobserve(v));
    };
  }, [videos, audioUnlocked]);

  async function likeVideo(item) {
  const response = await axios.post(
    "http://localhost:3000/api/food/like",
    { foodId: item._id },
    { withCredentials: true }
  );

  const updatedFood = response.data.food;

  setVideos((prev) =>
    prev.map((v) =>
      v._id === item._id
        ? { ...v, likeCount: updatedFood.likeCount }
        : v
    )
  );

  console.log(response.data.message);
}


  async function savVideo(item) {
  try {
    const response = await axios.post(
      "http://localhost:3000/api/food/save",
      { foodId: item._id },
      { withCredentials: true }
    );

    const updatedFood = response.data.food;

    setVideos((prev) =>
      prev.map((v) =>
        v._id === item._id
          ? { ...v, savesCount: updatedFood.savesCount }
          : v
      )
    );

    console.log(response.data.message);
  } catch (err) {
    console.error("Error saving video:", err.message);
  }
}


  return (
    <div className="h-screen w-full overflow-y-scroll snap-y snap-mandatory bg-black relative">
      {/* Toast Message */}
      {toastMessage && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 bg-gray-800 text-white px-4 py-2 rounded shadow-lg z-60">
          {toastMessage}
        </div>
      )}

      {/* ------------- SIDEBAR ------------- */}
      {/* overlay: appears only when sidebar is open and closes sidebar on click */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* sidebar panel */}
      {/* Sidebar Panel */}
<div
  className={`fixed top-0 left-0 h-full w-64 bg-gray-900 text-white z-50 transform ${
    sidebarOpen ? "translate-x-0" : "-translate-x-full"
  } transition-transform duration-300 ease-in-out`}
>
  <div className="flex justify-between items-center px-4 py-3 border-b border-gray-700">
    <h2 className="text-lg font-semibold">Menu</h2>

    {/* ❌ Close button with glassmorphism + circular */}
    <button
      onClick={() => setSidebarOpen(false)}
      aria-label="Close menu"
      className="w-10 h-10 flex items-center justify-center 
                 rounded-full 
                 bg-white/10 backdrop-blur-md border border-white/20 
                 shadow-lg hover:scale-110 transition"
    >
      <i className="ri-close-line text-2xl text-white"></i>
    </button>
  </div>

  <div className="flex flex-col gap-4 p-4">
          
              <h3 className="text-2xl">User</h3>
          
              <Link to="/user/login" className="hover:text-red-400" onClick={() => setSidebarOpen(false)}>
                Login
              </Link>
              <Link to="/user/register" className="hover:text-red-400" onClick={() => setSidebarOpen(false)}>
              Register
              </Link>
              <hr />
              <h3 className="text-xl">Food Partner</h3>
          
              <Link to="/food-partner/login" className="hover:text-red-400" onClick={() => setSidebarOpen(false)}>
                Login
              </Link>
              <Link to="/food-partner/register" className="hover:text-red-400" onClick={() => setSidebarOpen(false)}>
                Register
              </Link>
          
              <hr />
              <Link to="/create-food" className="hover:text-red-400 text-xl" onClick={() => setSidebarOpen(false)}>  Create <i className="ri-add-circle-line"></i> </Link>
            </div>
</div>

{/* ☰ Menu toggle button (only when sidebar is closed) */}
{!sidebarOpen && (
  <button
    onClick={() => setSidebarOpen(true)}
    aria-label="Open menu"
    className="fixed top-4 left-4 z-60 
               w-12 h-12 flex items-center justify-center
               rounded-full 
               bg-white/10 backdrop-blur-md border border-white/20 
               shadow-lg text-white text-2xl
               hover:scale-110 transition"
  >
    <i className="ri-menu-2-line"></i>
  </button>
)}

      {/* ------------- /SIDEBAR ------------- */}

      {/* "Tap to enable sound" overlay */}
      {!audioUnlocked && (
        <div
          className="absolute top-0 left-0 w-full h-full z-50 flex items-center justify-center bg-black/50 text-white text-lg cursor-pointer"
          onClick={() => setAudioUnlocked(true)}
        >
          Tap anywhere to enable sound
        </div>
      )}

      {videos.map((video, idx) => (
        <div
          key={video._id}
          className="relative h-screen w-full snap-start flex items-center justify-center"
        >
          <video
            ref={(el) => (videoRefs.current[idx] = el)}
            src={video.video}
            autoPlay
            loop
            playsInline
            muted={mutedStates[idx]}
            className="h-full w-full object-cover cursor-pointer"
            onClick={() => {
              const v = videoRefs.current[idx];
              if (!v) return;
              if (v.paused) v.play();
              else v.pause();
            }}
          />

          {/* Mute/Unmute */}
          <button
            onClick={() => {
              const v = videoRefs.current[idx];
              if (!v) return;
              const newMutedStates = [...mutedStates];
              newMutedStates[idx] = !newMutedStates[idx];
              setMutedStates(newMutedStates);
              v.muted = newMutedStates[idx];
              v.volume = 1;
              v.play().catch(console.error);
            }}
            className="absolute top-5 right-5 bg-black/60 text-white px-3 py-1 rounded"
          >
            {mutedStates[idx] ? "🔇 Muted" : "🔊 Unmuted"}
          </button>

          {/* Overlay Buttons */}
          <div className="absolute right-4 bottom-68 flex flex-col items-center gap-3 text-white text-2xl font-thin">
            {/* Like */}
            <button
              onClick={() => likeVideo(video)}
              className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-lg hover:scale-110 transition"
            >
              <i className={video.likedByUser ? "ri-heart-fill bg-red-500" : "ri-heart-line"}></i>
            </button>
            <p className="text-sm mt-1">{video.likeCount ?? video.likes ?? 0}</p>

            {/* Save */}
            <button
              onClick={() => savVideo(video)}
              className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-lg hover:scale-110 transition"
            >
              <i className="ri-bookmark-line"></i>
            </button>
            <p className="text-sm mt-1">{video.savesCount ?? 0}</p>

            {/* Comment */}
            <button className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-lg hover:scale-110 transition">
              <i className="ri-message-2-line"></i>
            </button>
            <p className="text-sm mt-1">0</p>
          </div>

          {/* Video Details */}
          <div className="absolute bottom-18 left-0 w-full px-4 bg-black/50 py-5">
            <div className="flex gap-3 mb-3">
              <p className="text-white text-xl line-clamp-2">{video.name} :</p>
              <p className="text-white text-lg line-clamp-2">
                {video.description}
              </p>
            </div>
            <Link to="/create-food">
              <button className="px-5 py-2 bg-red-500 text-white rounded-full hover:bg-red-600">
                Visit Store
              </button>
            </Link>
          </div>
        </div>
      ))}

      {/* Bottom Nav */}
      <div className="fixed bottom-0 left-0 w-full bg-black/90 flex justify-around py-3 border-t border-gray-700 text-white text-2xl">
        <Link
          to="/"
          className={`flex flex-col items-center ${
            location.pathname === "/" ? "text-white" : "text-white/70"
          }`}
        >
          <i className="ri-home-line"></i>
          <span className="text-xs">Home</span>
        </Link>

        <Link
          to="/saved"
          className={`flex flex-col items-center ${
            location.pathname === "/saved" ? "text-white" : "text-white/70"
          }`}
        >
          <i className="ri-bookmark-line"></i>
          <span className="text-xs">Saved</span>
        </Link>
      </div>
    </div>
  );
};

export default Home;
