import jwt from "jsonwebtoken"

//seller login : /api/seller/login

export const sellerLogin=async(req,res)=>{
    try {
        const{email,password}=req.body;

        if(email===process.env.SELLER_EMAIL && password===process.env.SELLER_PASSWORD){
               const token=jwt.sign({email},process.env.JWT_SECRET,{
                expiresIn:"7d",

            });
            res.cookie("token", token, {
                  httpOnly: true,
                  secure: process.env.NODE_ENV === "production",
                  sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
                  maxAge: 7 * 24 * 60 * 60 * 1000,
                });
            res.status(200).json({
                message:"Login successfull",
                success:true
            })
        }
    } catch (error) {
          return res.status(500).json({
             message: "Internal server error",
             success: false,
    });
    }
}
//logout seller
export const sellerLogout=async(req,res)=>{
    try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
    });

    return res.status(200).json({
      message: "User logged out successfully",
      success: true,
    });

  } catch (error) {
    console.error("Logout Error:", error);
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
}


//checkauth  :/api/seller/is-auth
export const isAuthSeller=(req,res)=>{
    try {
        
    } catch (error) {
        console.error("Error in isAuthSeller",error);
        res.status(500).json({
            message:"Internal server error"
        })
    }
}