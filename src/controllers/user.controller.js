const User = require("../models/user.model");
const jwt = require("jsonwebtoken");
const {
  userValidator,
  userEmailValidator,
  userLoginValidator,
} = require("../validators/user.validate");
const bcrypt = require("bcryptjs");

module.exports.createUser = async (req, res) => {
  const { error, value } = userValidator(req.body);

  try {
    if (error) {
      return res.status(400).json({
        status: false,
        message: error.message,
      });
    }

    const checkUser = await User.findOne({ email: value.email });

    if (checkUser) {
      return res.status(400).json({
        status: false,
        message: "user with email already exist",
      });
    }

    const hashedPassword = bcrypt.hashSync(value.password, 10);

    await User.create({ ...value, password: hashedPassword });

    res.status(201).json({
      status: true,
      message: "User account created",
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: "Error: Unable to create user",
    });
  }
};

module.exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find();

    if (!users) {
      return res.status(404).json({
        status: false,
        message: "No user found",
        data: [],
      });
    }

    res.status(200).json({
      status: true,
      message: "User retrieved successfully",
      data: users,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: "Error: Unable to create user",
    });
  }
};

module.exports.loginUser = async (req, res) => {

  const { error, value } = userLoginValidator(req.body);

  try {
    if (error) {
      return res.status(400).json({
        status: false,
        message: error.message,
      });
    }

    const user = await User.findOne({ email: value.email });

    if (!user) {
      return res.status(400).json({
        status: false,
        message: "Invalid email or password",
      });
    }

    const validatePassword = bcrypt.compareSync(value.password, user.password);

    if (!validatePassword) {
      return res.status(400).json({
        status: false,
        message: "Invalid email or password",
      });
    }

    const userData = user.toObject();
    delete userData.password;
    const token = jwt.sign(
      {
        id: user._id,
        email: user.email,
        role: user.role
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d"
      }
    );
    res.status(200).json({
      status: true,
      message: "Login Successful",
      token,
      data: userData,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      status: false,
      message: "Unable to login user",
    });
  }
}

module.exports.getUserById = async (req, res) => {


  try {

    const user = await User.findById(req.body.id);

    if (!user) {
      return res.status(404).json({
        status: false,
        message: "User with ID not found",
      });
    }

    const { password, ...credentials } = user._doc;

    res.status(200).json({
      status: true,
      message: "User retrieved successfully",
      data: credentials,
    });


  } catch (error) {
    res.status(500).json({
      status: false,
      message: "Unable to retrieve user"
    });
  }
};
