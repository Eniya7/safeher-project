const express = require("express");
const router = express.Router();
const User = require("../models/UserModel");


router.post("/signup", async (req, res) => {
  try {
    const { name, email, password, contacts } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = new User({
      name,
      email,
      password,
      contacts
    });

    await user.save();

    res.json({
      message: "Registered successfully",
      user
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Signup failed" });
  }
});



router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log("LOGIN REQUEST:", email, password);

    const user = await User.findOne({ email, password });

    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    console.log("USER FOUND:", user); 
    res.json({
      message: "Login successful",
      user
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Login failed" });
  }
});


router.post("/updateContacts", async (req, res) => {
  try {
    const { email, contacts } = req.body;

    await User.updateOne({ email }, { contacts });

    res.json({ message: "Contacts updated" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Update failed" });
  }
});

module.exports = router;