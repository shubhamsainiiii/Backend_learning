const express = require('express');
const router = express.Router();
const signupController = require('../Controller/SignupController')

router.post('/signup', signupController.signup)
router.get('/getalluser', signupController.getsignupData)
router.get('/getoneuser', signupController.getOneUser)

module.exports = router;