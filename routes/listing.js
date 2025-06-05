const express = require("express");
const router = express.Router();
const Listing = require("../models/listing.js");
const wrapAsync = require("../utils/wrapAsync.js");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const listingController = require("../controller/listings.js");
const mongoose = require("mongoose");
const multer = require("multer");
const {storage}=require("../cloudconfig.js");
const upload =multer({storage});




// Middleware to validate ObjectId
const validateObjectId = (req, res, next) => {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        req.flash("error", "Invalid listing ID!");
        return res.redirect("/listings");
    }
    next();
};

// Index and Create routes
router
    .route("/")
    .get(wrapAsync(listingController.index))
    .post(
        isLoggedIn,
        upload.single("listing[image]"),
        validateListing,
        wrapAsync(listingController.CreateForm)
    );
   

// New route
router.get("/new", isLoggedIn, listingController.renderNewForm);

// Show, Update, and Delete routes (with ObjectId validation)
router
    .route("/:id")
    .get(validateObjectId, wrapAsync(listingController.showNewForm))
    .put(
        isLoggedIn,
        isOwner,
        upload.single("listing[image]"),
        validateObjectId,
        validateListing,
        wrapAsync(listingController.updateForm)
    )
    .delete(
        isLoggedIn,
        isOwner,
        validateObjectId,
        wrapAsync(listingController.distroy)
    );

// Edit route
router.get("/:id/edit", 
    isLoggedIn, 
    isOwner, 
    validateObjectId, 
    wrapAsync(listingController.editForm)
);







module.exports=router;


