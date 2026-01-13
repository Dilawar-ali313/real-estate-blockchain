const express = require("express");
const router = express.Router();
const multer = require("multer");
const auth = require("../middleware/auth");

const {
  registerProperty,
  verifySearch,
  allProperties,
} = require("../controllers/propertyController");

// ================= MULTER =================
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// ================= ROUTES =================
router.post(
  "/register",
  auth,
  upload.array("documents"),
  registerProperty
);

router.get("/verify", verifySearch);
router.get("/all", allProperties);

module.exports = router;