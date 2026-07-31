const express = require("express");

const router = express.Router();

const { loginAdmin } = require("../controllers/adminAuth.controller");
const adminAuth = require("../middlewares/auth.middleware");

router.post("/admin/login", loginAdmin);

router.get("/admin/dashboard", adminAuth, (req, res) => {
  res.json({
    status: true,
    message: "Welcome Admin",
  });
});

module.exports = router;