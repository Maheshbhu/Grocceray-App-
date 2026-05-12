import express from "express";
import { loginUser, logOutUser, registerUser } from "../Controllers/user.controller.js";
import { authUser, isAuth } from "../middlewares/authUser.js";

const router=express.Router();

router.post("/register",registerUser)
router.post("/login",loginUser);
router.get("/logout",authUser,logOutUser);
router.get("/is-auth",authUser,isAuth);


export default router