const userModel = require('../models/user.model');
const jwt=require('jsonwebtoken');
const bcrypt=require('bcrypt');
const blackList = require('../models/blackList');
const captianModel=require('../models/captian.model');

module.exports.authUser = async(req,res,next)=>{
    const token = req.cookies.token || req.headers.authorization?.split(' ')[ 1 ];
    if(!token){
        return res.status(401).json({message: "Unauthorized"});
    }
    const isblacklist = await blackList.findOne({token:token});
    if(isblacklist){
        return res.status(401).json({message: "Unauthorized"});
    }

    try {
        const decode=jwt.verify(token,process.env.jwt_secret);
        const user = await userModel.findById(decode._id);
        req.user=user;
        return next();
    } catch (error) {
        return res.status(401).json({message: "Unauthorized"});
    }
}

module.exports.authCaptian = async(req,res,next)=>{
    const token = req.cookies.token || req.headers.authorization?.split(' ')[ 1 ];
    if(!token){
        return res.status(401).json({message: "Unauthorized"});
    }
    const isblacklist = await blackList.findOne({token:token});
    if(isblacklist){        
        return res.status(401).json({message: "Unauthorized"});
    }
    try{
        const decode=jwt.verify(token,process.env.jwt_secret);
        const captian = await captianModel.findById(decode._id);
        req.captian=captian;
        return next();
    }
    catch(error){
        console.log(error);
        
        return res.status(401).json({message: "Unauthorized"});
    }
}