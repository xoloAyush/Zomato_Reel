const express = require('express');
const routes = express.Router();

const foodController = require('../controllers/food.controller');
const authMiddleware = require('../middleware/auth.middleware');

const multer = require('multer');

// ✅ Call memoryStorage() instead of passing function reference
const upload = multer({ storage: multer.memoryStorage() });

// POST /api/food/ [protected]
routes.post(
  '/',
  authMiddleware.authFoodPartnerMiddleware,
  upload.single("helloVideo"), // "helloVideo" must match your frontend form-data field name
  foodController.createFood
);

// GET /api/food/ [protected]
routes.get('/', authMiddleware.authUserMiddleware,
  foodController.getFoodItems
)

routes.post('/like', authMiddleware.authUserMiddleware, foodController.likeFood);

routes.post('/save', authMiddleware.authUserMiddleware, foodController.saveFood);

routes.get('/savedFoods', authMiddleware.authUserMiddleware, foodController.getsavedFoods);

module.exports = routes;
