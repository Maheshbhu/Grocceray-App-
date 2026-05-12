import express from "express";
import {getUserOrders,placeOrderCOD,getAllOrders} from "../Controllers/order.controller.js"
import { authSeller } from "../middlewares/authSeller.js";

const router=express.Router();

router.post("/cod",authSeller,placeOrderCOD);
router.get("/user",authSeller,getUserOrders);
router.get("/seller",authSeller,getAllOrders)


export default router;