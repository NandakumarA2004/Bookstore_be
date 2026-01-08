const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    userName: {
        type: String,
        required: true,
    }
    ,
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    bio: {
        type: String,
        default: 'bookstore user'
    },
    profilePic: {
        type: String,
        default: "",
    },
    userType: {
        type: String,
        default: "User",
        
    }

})
const userModel = mongoose.model('users', userSchema)

module.exports = userModel