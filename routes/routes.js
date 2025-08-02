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
 ///get

productRouter.get("/add-products",async(req,res)=>{
   try{
const products =await productsModel.find()
res.status(200).json({msg:"product add",data:products})
console.log(products)

   }catch(err){
res.status(500).json({err:"some thing not good"})
   }
 })

////patch
productRouter.patch("/update-products/:id",async(req,res)=>{
   try{
    const {productId}=  req.params.id
const updateProduct =await productsModel.findByIdAndUpdate(productId)
res.status(200).json({msg:"product add",data:updateProduct})
console.log(newProduct)

   }catch(err){
res.status(500).json({err:"some thing not good"})
   }
 })

//// delete
productRouter.delete("/delete/:id",async(req,res)=>{
   try{
    const {productId}=  req.params.id
const deletePro =await productsModel.findByIdAndDelete(productId)
res.status(200).json({msg:"pro delete"})
//onsole.log(newProduct)

   }catch(err){
res.status(500).json({err:"some thing not good"})
   }
 })
 module.exports=productRouter