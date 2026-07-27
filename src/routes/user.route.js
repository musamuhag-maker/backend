const express = require("express")
const { createUser, getAllUsers, getUserByEmail } = require("../controllers/user.controller")


const router = express.Router()


router.post("/users", createUser)
router.get("/user", getAllUsers)
router.post("/user", getUserByEmail)



module.exports = router