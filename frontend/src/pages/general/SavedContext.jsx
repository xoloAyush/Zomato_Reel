import React, { createContext, useState, useContext } from "react";
import axios from "axios";

const SavedContext = createContext();

export const SavedProvider = ({ children }) => {
  const [savedVideos, setSavedVideos] = useState([]);
  const [toastMessage, setToastMessage] = useState("");

  const saveVideo = async (video) => {
    try {
      const response = await axios.post(
        "http://localhost:3000/api/food/save",
        { foodId: video._id },
        { withCredentials: true }
      );

      if (response.data.save) {
        // ✅ Check if already in savedVideos
        if (!savedVideos.find((v) => v._id === video._id)) {
          setSavedVideos((prev) => [...prev, video]);
        }
        setToastMessage("Saved ✅");
      } else {
        setSavedVideos((prev) => prev.filter((v) => v._id !== video._id));
        setToastMessage("Removed ❌");
      }

      setTimeout(() => setToastMessage(""), 2000);
    } catch (err) {
      console.error("Save error:", err);
      setToastMessage("Error saving ❌");
      setTimeout(() => setToastMessage(""), 2000);
    }
  };

  return (
    <SavedContext.Provider value={{ savedVideos, saveVideo, toastMessage }}>
      {children}
    </SavedContext.Provider>
  );
};

export const useSaved = () => useContext(SavedContext);
