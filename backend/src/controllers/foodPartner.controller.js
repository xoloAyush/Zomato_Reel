const foodPartnerModel = require('../models/foodpartner.model');

const foodModel = require('../models/food.model');

async function getFoodPartnerById(req, res) {
  try {
    const { id } = req.params;

    const foodPartner = await foodPartnerModel.findById(id);

    const foodItemsByFoodPartner = await foodModel.find({ foodPartner: id });

    if (!foodPartner) {
      return res.status(404).json({ message: "Food partner not found" });
    }

    return res.status(200).json({
      message: "Food partner retrieved successfully",
      foodPartner :{
        ...foodPartner.toObject(),
        foodItems: foodItemsByFoodPartner
      }
// without spread operator(...)
      // {
//   "message": "Food partner retrieved successfully",
//   "foodPartner": {
//     "foodPartner": {
//       "_id": "68b971...",
//       "name": "Burger Hub",
//       "address": "123 Street",
//       "__v": 0
//     },
//     "foodItems": [
//       {
//         "_id": "68b9d56a...",
//         "name": "test meal1",
//         "video": "https://ik.imagekit.io/mxqwlpjbx/food-videos/4e1102b8.mp4",
//         "description": "test description1",
//         "foodPartner": "68b971...",
//         "__v": 0
//       }
//     ]
//   }
// }
    });
  } catch (err) {
    console.error("Error fetching food partner:", err);
    return res.status(500).json({
      message: "Server error",
      error: err.message
    });
  }
}

module.exports = { getFoodPartnerById };
