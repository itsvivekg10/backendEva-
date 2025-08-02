const  express = require("express")

const userRouter = express.Router()

userRouter.post("/add-user",async(req,res)=>{
try{
    let addUser = await userModel.create(req.body)
res.send(200).json({msg:"new user added","newUser":addUser})
}catch(err){
   res.send(500).json({msg:"something wrong"})
}
})



module.exports=userRouter