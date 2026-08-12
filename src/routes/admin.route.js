const express = require("express");
const router = express.Router();

const adminAuth = require("../middlewares/adminauth.middleware");

const {
  loginAdmin,
  createAdmin,
  getPendingAgents,
  approveAgent,
  rejectAgent,
} = require("../controllers/adminAuth.controller");

// Public routes
router.post("/create-admin", createAdmin);
router.post("/admin-login", loginAdmin);

// Protected routes
router.get("/pending-agents", adminAuth, getPendingAgents);

router.put("/approve-agent/:id", adminAuth, approveAgent);

router.put("/reject-agent/:id", adminAuth, rejectAgent);

module.exports = router;