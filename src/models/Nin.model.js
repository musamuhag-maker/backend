const mongoose = require("mongoose");

const ninSchema = new mongoose.Schema({
  nin: {
    type: String,
    required: true,
    unique: true,
  },
  fullname: String,
  dob: String,
  gender: String,
  phone: String,
});

module.exports = mongoose.model("NIN", ninSchema);