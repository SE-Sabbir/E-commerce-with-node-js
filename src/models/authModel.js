const mongoose = require('mongoose')

const authShcema = new mongoose.Schema({
    userName:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    phone:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    otp:{
        type:Number,
        default:null
    },
    expireOtpTime:{
        type:String,
        default:null
    },
    address:{
        type:String,
        required:true
    },
    userRole:{
        type:String,
        enum: ["admin" , "staff" , "user"],
        default:"user"
    },
    isverified:{
        type:String,
        default:false
    },
    avatar:{
        type:String,
        default:"https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_640.png"
    }
}, {timestamps:true})

module.exports = mongoose.model('auth' , authShcema)