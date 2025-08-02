const express = require("express")
const orderRotue  =  express.Router()
orderRotue.post("/orders",async(req,res)=>{
    try{
        let newOrder = await orderModel.create(req.body)
res.send(200).json({msg:"order done",data:newOrder})
    }catch(err){
        console.log(err)
    }
})


module.exports=  orderRotue
