import express from "express";
import { authSeller } from "../middlewares/authSeller.js";
import { updateCart } from "../Controllers/cart.controller.js";



const router=express.Router();

router.post("/update",authSeller,updateCart)


export default router;