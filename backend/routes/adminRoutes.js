
const router = require("express").Router();
const auth = require("../middleware/auth");
const { pending, verify } = require("../controllers/adminController");

router.get("/pending", auth, pending);
router.put("/verify/:id", auth, verify);

module.exports = router;
