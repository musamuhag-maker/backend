const express = require("express");
require("dotenv").config();
const cors = require("cors");
const mongoose = require("mongoose");

// ROUTES
const userRouter = require("./src/routes/user.route");
const profileRoute = require("./src/routes/profile.route");
const adiminRoute = require("./src/routes/admin.route");
const agentRoutes = require("./src/routes/agents.route");

const app = express();

// ================================
// Middleware
// ================================
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ================================
// Port
// ================================
const PORT = process.env.PORT || 5001;

// ================================
// MongoDB
// ================================
const DB_CONNECTION = process.env.MONGO_URI;

if (!DB_CONNECTION) {
  console.error("❌ MONGO_URI environment variable is missing.");
  process.exit(1);
}

// ================================
// Routes
// ================================
app.use("/api", userRouter);
app.use("/api/admin", adiminRoute);
app.use("/api/agent", agentRoutes);
app.use("/api/profile", profileRoute);

// ================================
// Basic health check
// ================================
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Luxury Dwells Backend API is running 🚀",
  });
});

// ================================
// Connect MongoDB + Start Server
// ================================
mongoose
  .connect(DB_CONNECTION)
  .then(() => {
    console.log("✅ MongoDB Connected successfully");

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("❌ Database Error:", error.message);
    process.exit(1);
  });