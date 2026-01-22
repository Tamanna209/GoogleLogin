import express from 'express';
import { callBackk, getUser, logOut } from '../controllers/userAuth.controller.js';
import passport from 'passport';
const userRouter=express.Router();

userRouter.get('/google',   passport.authenticate("google", {scope:['profile', 'email']}));
userRouter.get('/google/callback' ,    passport.authenticate("google", {failureRedirect:'/'})  ,  callBackk);
userRouter.get("/logout" , logOut);
userRouter.get('/user', getUser);

export default userRouter;