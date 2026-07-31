const express = require("express");

const router = express.Router();

const auth = require("../middlewares/auth.middleware");

const { getProfile, updateProfile, changePassword } = require("../controllers/profile.controller");




router.get("/", auth, getProfile);
router.put("/", auth, updateProfile);
router.put("/change-password", auth, changePassword);

module.exports = router;