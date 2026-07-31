const mongoose = require("mongoose")


const userSchema = mongoose.Schema({
    fullname: {type: String, required:true},
    email: {type: String, required:true},
    role: {type: String,  enum: ["user", "agent", "admin", "super-admin"], required:true, default: "user"},
    password: {type: String, required:true, minLength: 8},
    nin: {type: String, required:false},
})

module.exports.User = mongoose.model("Users", userSchema)