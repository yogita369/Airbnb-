const express= require("express");// express
const router=express.Router({});
const User = require('../models/user'); // Adjust the path as necessary
const wrapAsync = require("../utils/wrapAsync");
const passport = require("passport");
const{saveRedirectUrl} =require("../middleware.js")
const{isLoggedIn}=require("../middleware.js")

const userController =require("../controller/users.js")



router
.route("/signup")
.get(userController.rendersignup)
.post(wrapAsync(userController.signup));

router
.route("/login")
.get(userController.renderLogin)
.post( saveRedirectUrl,//used before because as we log in passport will refresh all the data
    passport.authenticate("local",
    {failureRedirect:'/login',failureFlash:true}),
    userController.login)
    


router.get("/logout",userController.logout)


module.exports=router;