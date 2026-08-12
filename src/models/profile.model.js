const mongoose = require("mongoose")


const profileSchema = mongoose.Schema({
    fullname: { type: String, required: true },
    email: { type: String, required: true },
    password: { type: String, required: true, minLength: 8 },
    nin: { type: String, required: false }, nin: {
        type: String,
        default: "",
        unique: true,
        sparse: true,
    },

    ninVerified: {
        type: Boolean,
        default: false,
    },

    isAgent: {
        type: Boolean,
        default: false,
    },
})

module.exports.Profile = mongoose.model("Profile", profileSchema)