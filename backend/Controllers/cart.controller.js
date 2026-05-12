import User from "../models/user.model.js";
export const updateCart=async(req,res)=>{
    try {
        const userId=req.user;
        const{cartItems}=req.body;
        const UpdatedUser=await User.findByIdAndUpdate(userId,{cartData:cartItems},{
            new:true
        })
        
        if(!UpdatedUser){
            return res.status(404).json({
                message:"User Not found",
                success:false
            })
        }

        res.status(200).json({
            UpdatedUser,
            success:true
        })
    } catch (error) {
       res.status(500).json({
        message:"Server error",
        error:error.message
       }) 
    }

}