import express from "express";
import { addAdress, getAddress } from "../Controllers/address.controller.js";
import { authUser } from "../middlewares/authUser.js";

const router=express.Router();
router.post("/add",authUser,addAdress)
router.get("/get",authUser,getAddress)

export default router;