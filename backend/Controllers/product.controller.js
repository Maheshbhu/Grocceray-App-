import Product from "../models/product.model.js";
import { v2 as cloudinary } from "cloudinary";
export const addProduct=async(req,res)=>{
try {
    
const{name,description,price,offerPrice,category}=req.body;

const images=req.files?.map((file)=>file.filename);

// let imageUrls=await Promise.all(images.map(async(item)=>{
//     let result=await cloudinary.uploader.upload(item.path,{
//         resource_type:"image"
//     });
//     return result.secure_url;
// }));

await Product.create({
    name,
    description,
    offerPrice,
    price,
    category,
    images
})

res.status(201).json({
    message:"Product added successfully",
    success:true
})


} catch (error) {
     console.error("Logout Error:", error);
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
}
}


export const getProduct=async(req,res)=>{
    try {
       const products=(await Product.find({})).toSorted({createdAt:-1});

    } catch (error) {


        console.error("Logout Error:", error);
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
    }
}

export const getProductById=async()=>{
    try {
    const {id}=req.body;
    const product=await Product.findById(id);
    if(!product){
        return res.status(404).json({
            message:"product not found",
            success:false
        })
    }
    res.status(200).json({
        product,
        success:true
    })

    } catch (error) {
         console.error("Logout Error:", error);
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
    }
}


//change stock :/api/product

export const changeStock=async(req,res)=>{
   try {
    const { id, inStock } = req.body;

    const product = await Product.findByIdAndUpdate(
        id,                 // ID directly, not inside object
        { inStock },        // update object
        { new: true }       // return updated document
    );

    res.status(200).json({message:"product updated",
        success:true,
        product});
} catch (error) {
    res.status(500).json({ message: error.message });
}
}