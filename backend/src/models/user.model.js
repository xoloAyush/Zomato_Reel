const mongoose = require('mongoose');

const { Schema } = mongoose;

const userSchema = new Schema({

    fullname: { 
        type: String, 
        required: true },

    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    }
    // savedFoods: [{ type: mongoose.Schema.Types.ObjectId, ref: "Food" }],

}, { timestamps: true })

const userModel = mongoose.model('users', userSchema);

module.exports = userModel;