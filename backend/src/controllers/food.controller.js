const foodModel = require('../models/food.model');
const foodPartnerModel = require('../models/foodpartner.model');
const likeModel = require('../models/likes.model');
const saveModel = require('../models/save.model');

const storageService = require('../services/storage.service');
const { v4: uuid } = require('uuid');

/**
 * Create Food
 */
async function createFood(req, res) {
  try {
    if (!req.foodPartner) {
      return res.status(401).json({ message: "Food partner not found. Login first." });
    }

    let videoUrl = "";

    if (req.file) {
      // Case 1: File upload
      const fileUploadResult = await storageService.uploadFile(req.file.buffer, uuid());
      videoUrl = fileUploadResult.url;
    } else if (req.body.helloVideo) {
      // Case 2: Video URL
      videoUrl = req.body.helloVideo;
    } else {
      return res.status(400).json({ message: "No video file or URL provided." });
    }

    const foodItem = await foodModel.create({
      name: req.body.name,
      description: req.body.description,
      video: videoUrl,
      foodPartner: req.foodPartner._id,
      likeCount: 0,
      savesCount: 0
    });

    res.status(201).json({
      message: "Food created successfully",
      food: foodItem
    });

  } catch (error) {
    console.error("Error creating food:", error);
    res.status(500).json({ message: "Something went wrong", error: error.message });
  }
}

/**
 * Get All Foods
 */
async function getFoodItems(req, res) {
  try {
    const foodItems = await foodModel.find({});

    res.status(200).json({
      message: "Food items fetched successfully",
      foodItems
    });
  } catch (error) {
    console.error("Error fetching food items:", error);
    res.status(500).json({ message: "Something went wrong", error: error.message });
  }
}

/**
 * Like / Unlike Food
 */
async function likeFood(req, res) {
  try {
    const { foodId } = req.body;
    const user = req.user;

    const isAlreadyLiked = await likeModel.findOne({ user: user._id, food: foodId });

    if (isAlreadyLiked) {
      await likeModel.deleteOne({ user: user._id, food: foodId });

      const food = await foodModel.findByIdAndUpdate(
        foodId,
        { $inc: { likeCount: -1 } },
        { new: true }
      );

      return res.status(200).json({
        message: "Food unliked successfully",
        food
      });
    }

    await likeModel.create({ user: user._id, food: foodId });

    const food = await foodModel.findByIdAndUpdate(
      foodId,
      { $inc: { likeCount: +1 } },
      { new: true }
    );

    res.status(201).json({
      message: "Food liked successfully",
      food
    });
  } catch (error) {
    console.error("Error liking food:", error);
    res.status(500).json({ message: "Something went wrong", error: error.message });
  }
}

/**
 * Save / Unsave Food
 */
async function saveFood(req, res) {
  try {
    const { foodId } = req.body;
    const user = req.user;

    const isAlreadySaved = await saveModel.findOne({ user: user._id, food: foodId });

    if (isAlreadySaved) {
      await saveModel.deleteOne({ user: user._id, food: foodId });

      const food = await foodModel.findByIdAndUpdate(
        foodId,
        { $inc: { savesCount: -1 } },
        { new: true }
      );

      return res.status(200).json({
        message: "Food unsaved successfully",
        food
      });
    }

    await saveModel.create({ user: user._id, food: foodId });

    const food = await foodModel.findByIdAndUpdate(
      foodId,
      { $inc: { savesCount: +1 } },
      { new: true }
    );

    res.status(201).json({
      message: "Food saved successfully",
      food
    });
  } catch (error) {
    console.error("Error saving food:", error);
    res.status(500).json({ message: "Something went wrong", error: error.message });
  }
}

async function getsavedFoods(req, res){
  const user = req.user

  const savedFoods = await saveModel.find({user: user._id}).populate('food')

  if(!savedFoods || savedFoods.length === 0){
    return res.status(404).json({message: "No saved foods found"})
  }

  res.status(200).json({
    message: "Saved foods fetched successfully", savedFoods
  })
}

module.exports = { createFood, getFoodItems, likeFood, saveFood , getsavedFoods };
