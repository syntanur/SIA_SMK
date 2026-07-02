const express = require("express");
const router = express.Router();

const authenticate = require("../middleware/auth.middleware");
const authorize = require("../middleware/role.middleware");

console.log("authenticate =", authenticate);
console.log("authorize =", authorize);


// Test profile
router.get(
  "/profile",
  authenticate,
  (req, res) => {
    res.json({
      success: true,
      message: "Berhasil mengakses profile",
      user: req.user,
    });
  }
);


// Test admin
router.get(
  "/admin",
  authenticate,
  authorize(1),
  (req, res) => {
    res.json({
      success: true,
      message: "Selamat datang Superadmin",
    });
  }
);

module.exports = router;