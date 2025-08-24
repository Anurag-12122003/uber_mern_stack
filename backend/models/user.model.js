const mongoose=require('mongoose');
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');


const userdb= new mongoose.Schema({
    fullname: {
        firstname: {
            type: String,
            required:true,
            minlength:[3,'First name must be contain at least 3 character']
        },
        lastname: {
            type: String,
            minlength:[3,'Last name must be contain at least 3 character']
        }
    },
    email: {
        type: String,
        required:true,
        unique:true,
        
    },
    password: {
        type: String,
        required:true,
        select: false
    },
    socketId:{
        type:String
    }

})
userdb.methods.generateAuthToken = function(){
    const token=jwt.sign({_id: this._id}, process.env.jwt_secret,{expiresIn:'24h'});
    return token;
}

userdb.methods.comparePassword = async function (password) {
    return await bcrypt.compare(password, this.password);
    
}

userdb.statics.hashPassword = async function (password) {
    
    return await bcrypt.hash(password,10);
}

const userModel = mongoose.model('user',userdb);

module.exports =userModel;