const mongoose  = require("mongoose")

const connectToDb = async()=>{
    try{
await mongoose.connect("mongodb://localhost:27017/products")
console.log("db connnected")
    }catch(err){
        console.log(err)
    }
}

module.exports= connectToDb