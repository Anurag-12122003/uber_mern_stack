const express=require('express');
const router= express.Router();
const { body } = require('express-validator');
const userController = require('../controller/user.controler');
const auth=require('../middleware/user.middle');

router.post('/register',[
    body('email').isEmail().withMessage('invalid email'),
    body('fullname.firstname').isLength({min:3}).withMessage("first name contain at least 3 character"),
    body('password').isLength({min:6}).withMessage("password contain at least 6 character")

],userController.registerUser);

router.post('/login',[
    body('email').isEmail().withMessage('invalid email'),
    body('password').isLength({min:6}).withMessage("password contain at least 6 character")
],userController.loginUser);

router.get('/profile',auth.authUser,userController.getProfile);
router.get('/logout',auth.authUser,userController.logoutUser);

module.exports =router;