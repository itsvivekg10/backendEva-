const express =  require("express")
const productsModel = require("../models/productmodels")
 const productRouter = express.Router()

 productRouter.post("/add-products",async(req,res)=>{
   try{
const newProduct =await productsModel.create(req.body)
res.status(200).json({msg:"product add",data:newProduct})
console.log(newProduct)

   }catch(err){
res.status(500).json({err:"some thing not good"})
   }
 })
 module.exports=productRouter