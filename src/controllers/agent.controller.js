const User = require("../models/user.model");
const NIN = require("../models/Nin.model");

exports.verifyNIN = async (req, res) => {
  try {
    const { nin } = req.body;

    if (!req.user || !req.user.id) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized access.",
      });
    }

    if (!nin) {
      return res.status(400).json({
        success: false,
        message: "NIN is required.",
      });
    }

    if (!/^\d{11}$/.test(nin)) {
      return res.status(400).json({
        success: false,
        message: "NIN must contain exactly 11 digits.",
      });
    }

    const ninRecord = await NIN.findOne({ nin });

    if (!ninRecord) {
      return res.status(404).json({
        success: false,
        message: "NIN not found.",
      });
    }

    const existingUser = await User.findOne({ nin });

    if (
      existingUser &&
      existingUser._id.toString() !== req.user.id
    ) {
      return res.status(400).json({
        success: false,
        message: "This NIN is already used by another account.",
      });
    }

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    if (user.ninVerified && user.nin !== nin) {
      return res.status(400).json({
        success: false,
        message: "Your NIN is already verified.",
      });
    }

    user.nin = ninRecord.nin;
    user.ninVerified = true;

    await user.save();

    return res.status(200).json({
      success: true,
      message: "NIN verified successfully.",
      data: {
        fullname: ninRecord.fullname,
        gender: ninRecord.gender,
        dob: ninRecord.dob,
        phone: ninRecord.phone,
      },
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


exports.submitAgentApplication = async (req, res) => {
  try {
    if (!req.user || !req.user.id) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized access.",
      });
    }

    const {
      agencyName,
      yearsExperience,
      specialization,
      phone,
      address,
      profileImage,
      bio,
      licenseNumber,
      areasCovered,
    } = req.body;


    const user = await User.findById(req.user.id);


    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }


    if (!user.ninVerified) {
      return res.status(400).json({
        success: false,
        message: "Please verify your NIN first.",
      });
    }


    if (user.agentStatus === "pending") {
      return res.status(400).json({
        success: false,
        message: "Your application is already under review.",
      });
    }


    if (user.agentStatus === "approved") {
      return res.status(400).json({
        success: false,
        message: "You are already a verified agent.",
      });
    }


    if (
      !agencyName ||
      !yearsExperience ||
      !specialization ||
      !phone ||
      !address
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields.",
      });
    }


    user.agencyName = agencyName;
    user.yearsExperience = yearsExperience;
    user.specialization = specialization;
    user.phone = phone;
    user.address = address;
    user.profileImage = profileImage || null;
    user.bio = bio || "";
    user.licenseNumber = licenseNumber || "";
    user.areasCovered = areasCovered || [];
    user.agentStatus = "pending";
    user.submittedAt = new Date();


    await user.save();


    return res.status(200).json({
      success: true,
      message: "Agent application submitted successfully.",
      data: {
        agentStatus: user.agentStatus,
        submittedAt: user.submittedAt,
      },
    });


  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};