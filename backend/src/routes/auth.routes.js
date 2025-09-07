const express = require('express');

const routes = express.Router();
const { registerUser, loginUser, logoutUser,
    registerFoodPartner, loginFoodPartner, logoutFoodPartner
 } = require('../controllers/auth.controller');

routes.post('/register', registerUser);

routes.post('/login', loginUser);

routes.get('/logout', logoutUser);


routes.post('/food-partner/register', registerFoodPartner);

routes.post('/food-partner/login', loginFoodPartner);

routes.get('/food-partner/logout', logoutFoodPartner);

module.exports = routes;

