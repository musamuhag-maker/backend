const express = require("express");
const router = express.Router();

const {
  createUser,
  getAllUsers,
  loginUser,
  getUserById,
} = require("../controllers/user.controller");

const auth = require("../middlewares/auth.middleware");

const {
  getProfile,
  updateProfile,
} = require("../controllers/profile.controller");

router.post("/users", createUser);

router.get("/alluser", getAllUsers);

router.post("/loginUsers", loginUser);

router.get("/user/:id", getUserById);

router.get("/profile", auth, getProfile);

router.put("/profile", auth, updateProfile);

module.exports = router;