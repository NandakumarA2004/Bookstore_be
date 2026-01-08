const  mongoose = require('mongoose')
const bookSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true,
        unique:true
    },
    author:{
        type:String,
        required:true

    },
    price:{
        type:Number,
        required:true
    },
    abstract:{
        type:String,
        required:true
    },
    numberofPage:{
        type:Number,
        required:true
    },
    imageUrl:{
        type:String,
        required:true
    },
    uploadImage:{
        type:Array,
        required:true,
    },
    publisher:{
        type:String,
        required:true

    },
    language:{
        type:String,
        required:true
    },
    isbn:{
        type:Number,
        required:true
    },
    category:{
        type:String,
        required:true
    },
    discountPrice:{
        type:Number,
        required:true
    },
    userMail:{
        type:String,
        required:true
    }


})


const bookModel=mongoose.model('books',bookSchema)

module.exports = bookModel