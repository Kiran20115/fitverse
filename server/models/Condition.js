const mongoose = require("mongoose");

const ConditionSchema = new mongoose.Schema({
  email: String,
  date: String,
  conditions: [String]
});

module.exports = mongoose.model("Condition", ConditionSchema);