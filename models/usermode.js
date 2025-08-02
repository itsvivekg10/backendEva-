const mongoose = require("mongoose")

const  userSchema = new mongoose.Schema({
    customerName:String,
    email:String,
    adress:String,
    createdAt : new Date
})
const userModel = mongoose.model({"user":userSchema})
module.exports= userModel