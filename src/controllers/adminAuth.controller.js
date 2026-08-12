const { Admin } = require("../models/admin.model");
const User = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


// ===============================
// CREATE ADMIN
// ===============================
module.exports.createAdmin = async (req, res) => {
  try {
    const { fullname, email, password } = req.body;

    const existingAdmin = await Admin.findOne({ email });

    if (existingAdmin) {
      return res.status(400).json({
        status: false,
        message: "Admin already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const admin = await Admin.create({
      fullname,
      email,
      password: hashedPassword,
    });

    res.status(201).json({
      status: true,
      message: "Admin created successfully",
      admin,
    });

  } catch (err) {
    res.status(500).json({
      status: false,
      message: err.message,
    });
  }
};



// ADMIN LOGIN

module.exports.loginAdmin = async (req, res) => {
  try {

    const { email, password } = req.body;


    const admin = await Admin.findOne({ email });


    if (!admin) {
      return res.status(400).json({
        status: false,
        message: "Invalid email or password",
      });
    }


    const match = await bcrypt.compare(password, admin.password);


    if (!match) {
      return res.status(400).json({
        status: false,
        message: "Invalid email or password",
      });
    }


    const token = jwt.sign(
      {
        id: admin._id,
        role: "admin",
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );


    res.status(200).json({
      status: true,
      message: "Login Successful",
      token,
      admin,
    });


  } catch (err) {

    res.status(500).json({
      status: false,
      message: err.message,
    });

  }
};




// ===============================
// GET PENDING AGENT APPLICATIONS
// ===============================
module.exports.getPendingAgents = async (req, res) => {

  try {

    const agents = await User.find({
      agentStatus: "pending"
    })
    .select("-password");


    res.status(200).json({
      success: true,
      count: agents.length,
      data: agents,
    });


  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};




// ===============================
// APPROVE AGENT
// ===============================
module.exports.approveAgent = async (req, res) => {

  try {

    const agent = await User.findById(req.params.id);


    if (!agent) {
      return res.status(404).json({
        success: false,
        message: "Agent not found",
      });
    }


    agent.agentStatus = "approved";
    agent.isAgent = true;
    agent.role = "agent";


    await agent.save();


    res.status(200).json({
      success: true,
      message: "Agent approved successfully",
    });


  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }

};




// ===============================
// REJECT AGENT
// ===============================
module.exports.rejectAgent = async (req, res) => {

  try {

    const agent = await User.findById(req.params.id);


    if (!agent) {
      return res.status(404).json({
        success: false,
        message: "Agent not found",
      });
    }


    agent.agentStatus = "rejected";


    await agent.save();


    res.status(200).json({
      success: true,
      message: "Agent rejected successfully",
    });


  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }

};