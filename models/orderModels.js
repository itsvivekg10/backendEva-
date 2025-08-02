const mongoose = require("mongoose")
const userModel = require("./usermode")
const productsModel = require("./productmodels")

const  orderSchema = new mongoose.Schema({
   userId:userModel.userId,
   products:[{productId:productsModel.productId,quantity:Number}],
   totalAmout:Number,
   orderdAt:new Date

})
const orderModel = mongoose.model({"order":orderSchema})
module.exports= orderModel