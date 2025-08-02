const mongoose = require("mongoose")

const productScheema =new mongoose.Schema({
    name:String ,
    category:String,
    price :Number,
     inStock:Boolean,
     createdAt:Number
})  
const productsModel = mongoose.model("Product",productScheema)
module.exports = productsModel