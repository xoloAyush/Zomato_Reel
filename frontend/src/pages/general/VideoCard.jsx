import React, { useRef, useEffect, useState } from "react";
import "remixicon/fonts/remixicon.css";

const VideoCard = ({
  video,
  idx,
  mutedStates,
  setMutedStates,
  audioUnlocked,
  likeVideo,
  saveVideo,
  showStoreButton = false, // Only Home shows "Visit Store"
}) => {
  const videoRef = useRef(null);

  // Keep ref in sync with parent refs array (optional if parent uses refs array)
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = mutedStates[idx];
    }
  }, [mutedStates, idx]);

  return (
    <div
      key={video._id}
      className="relative h-screen w-full snap-start flex items-center justify-center"
    >
      <video
        ref={videoRef}
        src={video.video}
        autoPlay
        loop
        playsInline
        muted={mutedStates[idx]}
        className="h-full w-full object-cover cursor-pointer"
        onClick={() => {
          const v = videoRef.current;
          if (!v) return;
          if (v.paused) v.play();
          else v.pause();
        }}
      />

      {/* 🔊 Mute/Unmute */}
      <button
        onClick={() => {
          const v = videoRef.current;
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

      {/* Overlay buttons */}
      <div className="absolute right-4 bottom-68 flex flex-col items-center gap-3 text-white text-2xl font-thin">
        {/* ❤️ Like */}
        <button
          onClick={() => likeVideo(video)}
          className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-lg hover:scale-110 transition"
        >
          <i className="ri-heart-line"></i>
        </button>
        <p className="text-sm mt-1">{video.likeCount ?? video.likes ?? 0}</p>

        {/* 🔖 Save */}
        <button
          onClick={() => saveVideo(video)}
          className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-lg hover:scale-110 transition"
        >
          <i className="ri-bookmark-line"></i>
        </button>
        <p className="text-sm mt-1">{video.savesCount ?? 0}</p>

        {/* 💬 Comment */}
        <button className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-lg hover:scale-110 transition">
          <i className="ri-message-2-line"></i>
        </button>
        <p className="text-sm mt-1">0</p>
      </div>

      {/* Video details */}
      <div className="absolute bottom-18 left-0 w-full px-4 bg-black/50 py-5">
        <div className="flex gap-3 mb-3">
          <p className="text-white text-xl line-clamp-2">{video.name} :</p>
          <p className="text-white text-lg line-clamp-2">
            {video.description}
          </p>
        </div>
        {showStoreButton && (
          <button className="px-5 py-2 bg-red-500 text-white rounded-full hover:bg-red-600">
            Visit Store
          </button>
        )}
      </div>
    </div>
  );
};

export default VideoCard;
