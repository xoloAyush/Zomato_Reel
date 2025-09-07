const express = require('express');

const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
// const foodModel = require("../models/food.model");

const userModel = require('../models/user.model');
const foodPartnerModel = require('../models/foodpartner.model')

async function registerUser(req, res) {
  try {
    const { fullname, email, password } = req.body;

    const userExist = await userModel.findOne({ email });
    if (userExist) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
      fullname,
      email,
      password: hashedPassword
    });

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );

    res.cookie("token", token);

    res.status(201).json({
      message: "User registered successfully",
      user: {
        _id: user._id,
        fullname: user.fullname,
        email: user.email
      }
    });
  } catch (err) {
    console.error("Error in registerUser:", err.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
}


async function loginUser(req, res) {
    const {email, password} = req.body;

    const user = await userModel.findOne({email});

    if(!user) {
        return res.status(404).json({message: "not found"});
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if(!isPasswordValid) {
        return res.status(400).json({message: "Invalid credentials"});
    }

    const token = jwt.sign({
        id: user._id
    }, process.env.JWT_SECRET, {expiresIn: '2h'})

    res.cookie("token", token)

    res.status(200).json({
        message: "User logged in successfully",
        user:{
            _id: user._id,
        fullname: user.fullname,
        email: user.email,
        }
    })
}

async function logoutUser(req, res) {
    res.clearCookie("token");
    res.status(200).json({message: "User logged out successfully"});
}

async function registerFoodPartner(req, res) {
    const { name, email, password, phone, contactName, address } = req.body;

    const foodPartnerExist = await foodPartnerModel.findOne({ email });

    if (foodPartnerExist) {
        return res.status(400).json({ message: "Food Partner already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const foodPartner = await foodPartnerModel.create({
        name,
        email,
        password: hashedPassword,
        phone, 
        address,
        contactName
    });

    const token = jwt.sign(
        { id: foodPartner._id },
        process.env.JWT_SECRET,
        { expiresIn: '2h' }
    );

    res.cookie("tok", token);

    res.status(201).json({
        message: "Food Partner registered successfully",
        foodPartner: {
            _id: foodPartner._id,
            name: foodPartner.name,
            email: foodPartner.email,
            phone: foodPartner.phone, 
        address: foodPartner.address,
        contactName: foodPartner.contactName
        }
    });
}

async function loginFoodPartner(req, res) {
    const { email, password } = req.body;

    const foodPartner = await foodPartnerModel.findOne({ email });

    if (!foodPartner) {
        return res.status(404).json({ message: "Food Partner not found" });
    }

    const isPasswordValid = await bcrypt.compare(password, foodPartner.password);

    if (!isPasswordValid) {
        return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
        { id: foodPartner._id },
        process.env.JWT_SECRET,
        { expiresIn: '2h' }
    );

    res.cookie("tok", token);

    res.status(200).json({
        message: "Food Partner logged in successfully",
        foodPartner: {
            _id: foodPartner._id,
            name: foodPartner.name,
            email: foodPartner.email,
        }
    });
}

async function logoutFoodPartner(req, res) {
    res.clearCookie("tok");

    res.status(200).json({ message: "Food Partner logged out successfully" });
}

module.exports = {registerUser, loginUser, logoutUser, registerFoodPartner, loginFoodPartner, logoutFoodPartner };
