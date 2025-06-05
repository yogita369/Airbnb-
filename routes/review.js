const express= require("express");// express
const router=express.Router({mergeParams:true});
//merge params help to carry forward those
//  parameter from parent route(from route in app.js) to other child routes like review.js 
//here id was not passing 
const wrapAsync= require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const Review =require("../models/review.js");
const{validateReview, isReviewAuthor, isLoggedIn}=require("../middleware.js");

const reviewController =require("../controller/reviews.js")

//review delete
router.delete(
    "/:reviewId",
    isLoggedIn,
    isReviewAuthor,
    wrapAsync(reviewController.deleteReview)
); 
//the common part was /listings/:id/review
//post route
    router.post("/",
    isLoggedIn,
    validateReview,// wrap async for basic error handling
    wrapAsync(reviewController.showReview));




module.exports=router;