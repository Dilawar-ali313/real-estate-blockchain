const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const User = require("../models/User");

router.post("/wallet-login", async (req, res) => {
  try {
    const { wallet } = req.body;

    if (!wallet) {
      return res.status(400).json({ message: "Wallet missing" });
    }

    // Find or create user by wallet
    let user = await User.findOne({ wallet });

    if (!user) {
      user = await User.create({ wallet });
      console.log("✅ Wallet saved in DB:", wallet);
    } else {
      console.log("ℹ️ Wallet already exists:", wallet);
    }

    // Ensure JWT secret exists
    const secret = process.env.JWT_SECRET || "dev_secret_change_me";

    // Sign token
    const token = jwt.sign(
      { userId: user._id, wallet: user.wallet },
      secret,
      { expiresIn: "7d" }
    );

    return res.json({
      success: true,
      token,
      wallet: user.wallet,
    });
  } catch (error) {
    console.error("AUTH ERROR:", error);
    return res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;