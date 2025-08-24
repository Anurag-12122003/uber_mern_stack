const captainController= require('../controller/captian.controller');
const express=require('express');
const router= express.Router();
const { body } = require('express-validator');
const authCap=require('../middleware/user.middle');

router.post('/register',[
    body('email').isEmail().withMessage('invalid email'),
    body('fullname.firstname').isLength({min:3}).withMessage("first name contain at least 3 character"),
    body('password').isLength({min:6}).withMessage("password contain at least 6 character"),    
    body('vehicle.color').isLength({ min: 3 }).withMessage('Color must be at least 3 characters long'),
    body('vehicle.plate').isLength({ min: 3 }).withMessage('Plate must be at least 3 characters long'),
    body('vehicle.capacity').isInt({ min: 1 }).withMessage('Capacity must be at least 1'),
    body('vehicle.vehicleType').isIn([ 'car', 'motorcycle', 'auto' ]).withMessage('Invalid vehicle type')

],captainController.registerCaptian);

router.post('/login',[
    body('email').isEmail().withMessage('invalid email'),
    body('password').isLength({min:6}).withMessage("password contain at least 6 character")
],captainController.loginCaptian);

router.get('/profile',authCap.authCaptian,captainController.getCaptianProfile);
router.get('/logout',authCap.authCaptian,captainController.logoutCaptain);



module.exports = router;