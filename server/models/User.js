const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,

  goal: String,       // weight loss, fitness, muscle gain
  level: String,      // beginner, intermediate
  injury: String,     // leg, hand, back, none

  streak: {
    type: Number,
    default: 0
  },

  lastActiveDate: {
    type: Date,
    default: null
  }
});

module.exports = mongoose.model("User", UserSchema);