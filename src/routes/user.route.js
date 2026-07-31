const express = require("express")
const { createUser, getAllUsers, loginUser } = require("../controllers/user.controller")
const router = express.Router()
const auth = require("../middlewares/auth.middleware")
const { getProfile, updateProfile } = require("../controllers/profile.controller");

router.get("/profile", auth, getProfile);

router.put("/profile", auth, updateProfile);
router.post("/users", createUser)
router.get("/alluser", getAllUsers)
router.post("/loginUser", loginUser)



module.exports = router