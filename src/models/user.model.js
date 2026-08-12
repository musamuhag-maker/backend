const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    fullname: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    role: {
      type: String,
      enum: ["user", "agent", "admin", "super-admin"],
      default: "user",
    },

    password: {
      type: String,
      required: true,
      minlength: 8,
    },
    
    // NIN Verification

    nin: {
      type: String,
      default: "",
    },

    ninVerified: {
      type: Boolean,
      default: false,
    },

    // Agent Status

    isAgent: {
      type: Boolean,
      default: false,
    },

    agentStatus: {
      type: String,
      enum: ["none", "pending", "approved", "rejected"],
      default: "none",
    },

    // Agent Information

    agencyName: {
      type: String,
      default: "",
    },

    yearsExperience: {
      type: Number,
      default: 0,
    },

    specialization: {
      type: String,
      default: "",
    },

    licenseNumber: {
      type: String,
      default: "",
    },

    bio: {
      type: String,
      default: "",
    },

    areasCovered: [
      {
        type: String,
      },
    ],

    phone: {
      type: String,
      default: "",
    },

    address: {
      type: String,
      default: "",
    },

    profileImage: {
      type: String,
      default: "",
    },

    houseImage: {
      type: String,
      default: "",
    },

    // Admin

    rejectionReason: {
      type: String,
      default: "",
    },

    submittedAt: {
      type: Date,
      default: null,
    },

    approvedAt: {
      type: Date,
      default: null,
    },

    rejectedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("User", userSchema);