import Order from "../models/order.model.js";
import Product from "../models/product.model.js";
export const placeOrderCOD=async(req,res)=>{
    try {
        const userId=req.user;
        const{items,address}=req.body;
        if(!items || !address){
            return res.status(400).json({
                message:"Items and address are required",
                success:false
            })

        }

        let amount=await items.reduce((async(acc,item)=>{
            const product=await Product.findById(item.product);
            return (await acc)+product.offerprice*item.quantity
        },0));

        amount+=Math.floor(amount*2)/100;
        await Order.create({
            userId,
            items,
            address,
            amount,
            paymentMethod:"COD",
            isPaid:false
        });

        res.status(201).json({
            message:"Order placed successfully",
            success:true,
            amount
        })

    } catch (error) {
         return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
    }
};

export const getUserOrders=async(req,res)=>{
    try {
        const{userId}=req.user;
        const orders=await Order.find({
            userId,
            $or:[{paymentMethod:"COD"},{ispaid:true}]
        }).populate("items.product address").sort({createdAt:-1})

        res.status(200).json({
            success:true,
            orders
        })

    } catch (error) {
         return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
    }
};

export const getAllOrders=async(req,res)=>{
    try {
        
       const orders=await Order.find({
        $or:[{paymentMethod:"COD"},{ispaid:true}]
        }).populate("items.product address").sort({createdAt:-1})
        

         res.status(200).json({
            success:true,
            orders
        })


    } catch (error) {
         return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
    }
}