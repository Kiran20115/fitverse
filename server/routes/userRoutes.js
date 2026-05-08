const express = require("express");
const router = express.Router();
const User = require("../models/User");

// ================= SIGNUP =================
router.post("/signup", async (req, res) => {
  try {
    const { name, email, password, goal, level, injury } = req.body;

    // check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = new User({
      name,
      email,
      password,
      goal,
      level,
      injury
    });

    await user.save();

    res.json({
      message: "User created successfully",
      user
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ================= LOGIN =================
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email, password });

    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    res.json({
      message: "Login successful",
      user
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 🔥 UPDATE STREAK
router.post("/update-streak", async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });

    const today = new Date().toDateString();

    if (!user.lastActiveDate) {
      user.streak = 1;
    } else {
      const lastDate = new Date(user.lastActiveDate).toDateString();

      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);

      if (lastDate === yesterday.toDateString()) {
        user.streak += 1;
      } else if (lastDate !== today) {
        user.streak = 1;
      }
    }

    user.lastActiveDate = new Date();

    await user.save();

    res.json({ streak: user.streak });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
const Condition = require("../models/Condition");

// 🔥 SAVE DAILY CONDITION
router.post("/save-condition", async (req, res) => {
  try {
    const { email, conditions } = req.body;

    const today = new Date().toDateString();

    // check if already exists
    let existing = await Condition.findOne({ email, date: today });

    if (existing) {
      existing.conditions = conditions;
      await existing.save();
    } else {
      await Condition.create({
        email,
        date: today,
        conditions
      });
    }

    res.json({ message: "Saved successfully" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
router.post("/ai-condition", async (req, res) => {
  try {
    const { message } = req.body;
    const msg = message.toLowerCase();

    let conditions = [];

    if (msg.includes("back")) conditions.push("back");
    if (msg.includes("leg")) conditions.push("leg");
    if (msg.includes("hand") || msg.includes("arm")) conditions.push("hand");
    if (msg.includes("stomach") || msg.includes("abs")) conditions.push("stomach");
    if (msg.includes("tired") || msg.includes("low") || msg.includes("weak"))
      conditions.push("fatigue");

    res.json({ conditions });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const Feedback = require("../models/Feedback");

// ➕ Add feedback
router.post("/feedback", async (req, res) => {
  try {
    const { name, rating, message } = req.body;

    const newFeedback = new Feedback({ name, rating, message });
    await newFeedback.save();

    res.json({ success: true });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 📥 Get all feedback
router.get("/feedback", async (req, res) => {
  try {
    const data = await Feedback.find().sort({ date: -1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;