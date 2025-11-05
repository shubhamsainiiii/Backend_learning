const signup = require('../Model/SignupModel');
const bcrypt = require('bcrypt')

exports.signup = async (req, res) => {
    try {
        const { name, email, phone, password, age } = req.body
        if (!(name && email && phone && password && age)) {
            return res.status(404).send({ message: "all fields are required" })
        }
        const existMail = await signup.findOne({ email })
        if (existMail) {
            return res.status(404).send({ message: "user already exist" })
        }
        const salt = bcrypt.genSaltSync(12)
        const hashPassword = bcrypt.hashSync(password, salt)
        const data = { name, email, phone, age, password: hashPassword }
        const signUpData = new signup(data)
        await signUpData.save()
        console.log("signup data : ", signUpData)
        return res.status(202).send({ "sign up data ": signUpData })
    }
    catch (error) {
        res.status(500).send({ message: "internal server error", error })
    }
}

exports.getsignupData = async (req, res) => {
    try {
        const data = await signup.find()
        return res.status(202).send({ message: "all users data : ", data })
    }
    catch (error) {
        res.status(505).send({ message: "internal server error", error })
    }
}

exports.getOneUser = async (req, res) => {
    const { name } = req.query;
    if (!name) {
        res.status(404).send({ message: "name is required" })
    }
    console.log("req.query", req.query)
    const data = await signup.findOne({ name })
    if (!data) {
        res.status(404).send({ message: "no user founds" })
    }
    console.log("data : ", data)
    return res.status(202).send(data)
}