const mongoose = require("mongoose");

const PropertySchema = new mongoose.Schema(
  {
    propertyId: { type: String, required: true, unique: true },
    ownerWallet: { type: String, required: true },

    propertyAddress: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    zipCode: { type: String, required: true },
    propertySize: { type: String, required: true },

    description: String,
    documents: [String],

    status: { type: String, default: "pending" },
    hash: String,
    verifiedAt: Date,
    verifiedBy: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Property", PropertySchema);