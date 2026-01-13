const Property = require("../models/Property");
const genHash = require("../utils/hash");

// ================= REGISTER PROPERTY =================
exports.registerProperty = async (req, res) => {
  try {
    // Wallet auth check
    if (!req.user || !req.user.wallet) {
      return res.status(401).json({ message: "Wallet not authenticated" });
    }

    // Files check
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: "No documents uploaded" });
    }

    const {
      propertyAddress,
      city,
      state,
      zipCode,
      propertySize,
      description,
    } = req.body;

    if (!propertyAddress || !city || !state || !zipCode || !propertySize) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const documents = req.files.map((f) => f.filename);

    const propertyId =
      "PROP-2026-" + Math.floor(1000 + Math.random() * 9000);

    const hash = genHash({
      propertyId,
      propertyAddress,
      city,
      state,
      zipCode,
      propertySize,
      description,
      ownerWallet: req.user.wallet,
    });

    const property = await Property.create({
      propertyId,
      ownerWallet: req.user.wallet,
      propertyAddress,
      city,
      state,
      zipCode,
      propertySize,
      description,
      documents,
      hash,
    });

    return res.status(201).json({
      success: true,
      message: "Property registered successfully",
      property,
    });
  } catch (err) {
    console.error("REGISTER PROPERTY ERROR:", err);
    return res.status(500).json({
      success: false,
      message: "xxx Property registration failed",
      error: err.message,
    });
  }
};

// ================= VERIFY PROPERTY =================

exports.verifySearch = async (req, res) => {
  try {
    const q = req.query.q;

    if (!q) {
      return res.status(400).json({ message: "Search query missing" });
    }

    const property = await Property.findOne({
      $or: [
        { propertyId: q },
        { ownerWallet: q },
        { propertyAddress: { $regex: q, $options: "i" } },
      ],
    });

    if (!property) {
      return res.status(404).json({ message: "Property not found" });
    }

    return res.json({
      propertyId: property.propertyId,
      ownerWallet: property.ownerWallet,
      propertyAddress: property.propertyAddress,
      city: property.city,
      state: property.state,
      zipCode: property.zipCode,
      propertySize: property.propertySize,
      createdAt: property.createdAt,
      hash: property.hash,
    });

  } catch (err) {
    console.error("VERIFY ERROR:", err);
    res.status(500).json({ message: "Verify failed" });
  }
};


// ================= ALL PROPERTIES =================
exports.allProperties = async (req, res) => {
  try {
    const properties = await Property.find();
    res.json(properties);
  } catch (err) {
    res.status(500).json({ message: "Fetch failed" });
  }
};