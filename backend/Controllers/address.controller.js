import Address from "../models/adress.model.js";
export const addAdress=async(req,res)=>{
    try {
    const{userId}=req.user;
    const{address}=req.body;
    await Address.create({
        ...address,
        userId
    });

    res.status(201).json({
        message:"Address added successfully",
        success:true
    })
    } catch (error) {
         res.status(500).json({
        message:"Server error",
        error:error.message
       }) 
    }
}


export const getAddress=async(req,res)=>{
    try {
        const userId=req.user;
        const addresses=await Address.find({userId}).sort({createdAt:-1});
        res.status(200).json({
            success:false,
            addresses
        })

    } catch (error) {
         res.status(500).json({
        message:"Server error",
        error:error.message
       }) 
    }
}