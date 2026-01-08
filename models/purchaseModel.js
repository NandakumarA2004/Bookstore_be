const mongoose = require("mongoose");

const purchaseSchema =  mongoose.Schema({
    

    bookId:{
        type:String,
        required:true
    
    },
    bookName:{
        type:String,
        required:true
    },
    bookDesc:{
        type:String,
        required:true
    },
    sellerMail:{
        type:String,
        required:true
    },
    buyerMail:{
        type:String,
        required:true
    },bookImage:{
        type:String,
        required:true
    },
    bookPrice:{
        type:Number,
        required:true
    },
    bookDiscountPrice:{
        type:Number,
        required:true
    }

})

const purchaseModel = mongoose.model("purchases",purchaseSchema)
module.exports = purchaseModel
