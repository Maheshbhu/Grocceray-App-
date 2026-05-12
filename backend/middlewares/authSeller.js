import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

export const authSeller=(req,res,next)=>{
    try {
        const {sellerToken}=req.cookies;
        if(!sellerToken){
            return res.status(401).json({
                message:"Unauthorized",success:false
            })
        }


        const decode=jwt.verify(sellerToken,process.env.JWT_SECREt);
      if(decode.email===process.env.SELLER_EMAIL){
           next();
      }
        
    } catch (error) {
        console.error("Authorization error:",error)
    }

}

//check authuer : /api/user/is-auth

export const isAuth=async(req,res)=>{
    try {
        const userId=req.user;
        if(!userId){
            return  res.status(401).json({
                message:"Unauthorized",
                success:false
            })
        }
        const user=await User.findById(userId).select("-password");
        res.json({
            success:true,
            user
        })
        
    } catch (error) {
        console.error("Logout Error:", error);
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
    }
}
