const express = require("express")
require("dotenv").config()
const cors = require("cors")
const mongoose = require("mongoose")

// ROUTES HANDLER
const userRouter = require("./src/routes/user.route")
const profileRoute = require("./src/routes/profile.route")
const adiminRoute = require("./src/routes/admin.route")


const app = express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))


const PORT = process.env.PORT || 8000
const DB_CONNECTION = process.env.DB_CONNECTION

mongoose.connect(DB_CONNECTION)
    .then(() => console.log("MongoDB Connected successfully"))
    .catch((e) => console.log(`Database Error: ${e}`))


app.use("/api", userRouter)



app.listen(PORT, () => console.log(`Server running on port: ${PORT}`))