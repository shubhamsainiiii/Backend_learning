const express = require('express')
const mongoose = require('mongoose')
const PORT = 9090
const mongoUrl = 'mongodb+srv://shubham:1234@cluster0.2ceki.mongodb.net/BackendPractice'
mongoose.connect(mongoUrl)
const app = express();
app.use(express.json())
const signupRouter = require('./Routes/SignupRouter')
app.use('/signup', signupRouter);




app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`)
})