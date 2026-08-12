const mongoose = require("mongoose");
require("dotenv").config();

const NIN = require("../models/Nin.model");


const ninData = [
    {
        nin: "12345678901",
        fullname: "Musa Ibrahim",
        gender: "Male",
        dob: "2005-03-12",
        phone: "+2348012345678"
    },
    {
        nin: "12345678902",
        fullname: "Ahmed Yusuf",
        gender: "Male",
        dob: "2004-07-21",
        phone: "+2348023456789"
    },
    {
        nin: "12345678903",
        fullname: "Fatima Abdullahi",
        gender: "Female",
        dob: "2006-01-15",
        phone: "+2348034567890"
    }
];


const seedNIN = async () => {

    try {

        await mongoose.connect(process.env.DB_CONNECTION);

        console.log("MongoDB connected");


        await NIN.deleteMany();

        console.log("Old NIN removed");


        await NIN.insertMany(ninData);

        console.log("NIN seeded successfully");


        process.exit();


    } catch(error){

        console.log(error.message);

        process.exit(1);

    }

};


seedNIN();