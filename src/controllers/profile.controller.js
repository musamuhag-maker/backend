const { User } = require("../models/user.model");
const bcrypt = require("bcryptjs");

// GET PROFILE
module.exports.getProfile = async (req, res) => {
    try {

        const user = await User.findById(req.user.id).select("-password -nin");

        if (!user) {
            return res.status(404).json({
                status: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            status: true,
            message: "Profile fetched successfully",
            data: user
        });

    } catch (error) {

        res.status(500).json({
            status: false,
            message: "Server Error"
        });

    }
};

// UPDATE PROFILE
module.exports.updateProfile = async (req, res) => {
    try {

        const { fullname } = req.body;

        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                status: false,
                message: "User not found"
            });
        }

        user.fullname = fullname || user.fullname;

        await user.save();

        const { password, nin, ...data } = user._doc;

        res.status(200).json({
            status: true,
            message: "Profile updated successfully",
            data
        });

    } catch (error) {

        res.status(500).json({
            status: false,
            message: "Server Error"
        });

    }
};

// CHANGE PASSWORD

module.exports.changePassword = async (req, res) => {

    try {

        const {
            currentPassword,
            newPassword,
            confirmPassword
        } = req.body;

        if (!currentPassword || !newPassword || !confirmPassword) {
            return res.status(400).json({
                status: false,
                message: "All fields are required"
            });
        }

        if (newPassword !== confirmPassword) {
            return res.status(400).json({
                status: false,
                message: "Passwords do not match"
            });
        }

        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                status: false,
                message: "User not found"
            });
        }

        const correctPassword = bcrypt.compareSync(
            currentPassword,
            user.password
        );

        if (!correctPassword) {
            return res.status(400).json({
                status: false,
                message: "Current password is incorrect"
            });
        }

        user.password = bcrypt.hashSync(newPassword, 10);

        await user.save();

        res.status(200).json({
            status: true,
            message: "Password changed successfully"
        });

    } catch (error) {

        res.status(500).json({
            status: false,
            message: "Server Error"
        });

    }

};
// module.exports.updateProfile = async (req, res) => {
//     try {

//         const { fullname } = req.body;

//         const user = await User.findById(req.user.id);

//         if (!user) {
//             return res.status(404).json({
//                 status: false,
//                 message: "User not found"
//             });
//         }

//         user.fullname = fullname || user.fullname;

//         await user.save();

//         const { password, ...data } = user._doc;

//         res.status(200).json({
//             status: true,
//             message: "Profile updated successfully",
//             data
//         });

//     } catch (error) {

//         res.status(500).json({
//             status: false,
//             message: "Server Error"
//         });

//     }
// };