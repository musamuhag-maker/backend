const mongoose = require("mongoose");

const agentApplicationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    nin: {
      type: String,
      required: true,
    },

    agencyName: {
      type: String,
      required: true,
    },

    yearsOfExperience: {
      type: String,
      required: true,
    },

    specialization: {
      type: String,
      required: true,
    },

    officeAddress: {
      type: String,
      required: true,
    },

    bio: {
      type: String,
      required: true,
    },

    profileImage: {
      type: String,
      default: "",
    },

    meansOfIdentification: {
      type: String,
      default: "",
    },

    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },

    rejectionReason: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "AgentApplication",
  agentApplicationSchema
);