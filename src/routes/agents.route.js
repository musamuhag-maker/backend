const express = require("express");
const router = express.Router();

const auth = require("../middlewares/auth.middleware");

const {
  verifyNIN,
  submitAgentApplication,
} = require("../controllers/agent.controller");

router.post("/verify-nin", auth, verifyNIN);

router.post("/apply", auth, submitAgentApplication);

module.exports = router;