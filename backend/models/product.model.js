import mongoose from "mongoose";
const productSchema=new mongoose.Schema({
    name:
    {
        type:String,
        required:true
    },
    descriptiion:
    {
        type:Array,
        required:true
    },
    price:
    {
        type:Number,
        required:true
    },
    offerprice:
    {
        type:Number,
        required:true
    },
    image:{
        type:Array,
        required:true
    },
    category:{
        type:String,
        required:true
    },
    inStocke:{
        type:Boolean,
        default:true,
        required:true
    }
})

const Product=mongoose.model("Product",productSchema);
export default Product;