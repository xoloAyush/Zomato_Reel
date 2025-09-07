const foodPartnerModel = require('../models/foodpartner.model');
const jwt = require('jsonwebtoken');

const userModel = require('../models/user.model')

async function authFoodPartnerMiddleware(req, res, next) {
    // make sure cookie-parser is used in app.js/server.js: app.use(require("cookie-parser")())
    const token = req.cookies.tok; 

    if (!token) {
        return res.status(401).json({
            message: "Please login first"
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const foodPartner = await foodPartnerModel.findById(decoded.id);

        if (!foodPartner) {
          res.status(401).json({
            message:" Unauthorized "
          })
        }

        req.foodPartner = foodPartner;
        next();

    } catch (err) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
}

async function authUserMiddleware(req, res, next) {
  // const token = req.cookies?.token || req.headers["authorization"]?.split(" ")[1];

  const token = req.cookies.token

  if (!token) {
    return res.status(401).json({ message: "Please login first" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await userModel.findById(decoded.id);

    if (!user) {
      return res.status(401).json({ message: "User not found or unauthorized" });
    }

    req.user = user;
    next();

  } catch (err) {
    console.error("Auth Error:", err.message);
    return res.status(403).json({ message: "Invalid or expired token" });
  }
}

module.exports = { authFoodPartnerMiddleware, authUserMiddleware };
