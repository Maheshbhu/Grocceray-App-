import mongoose from "mongoose";

const orderSchema=new mongoose.Schema({
userId:{
    type:String,
    required:true
},
items: [
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "Product"
    },
    quantity: {
      type: Number,
      required: true
    }
  }
],
amount:{
    type:Number,
    required:true
},
address:{
    type:String,
    required:true,
    ref:"Address"
},
status:{
    type:String,
    default:"Order Placed"
},
payMentType:{
    type:String,
    required:true
},
isPaid:{
    type:Boolean,
    default:false,
    required:true
}


},{timestamps:true})

const Order=mongoose.model("Order",orderSchema);
export default Order;