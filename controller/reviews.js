const Listing = require("../models/listing.js");
const Review =require("../models/review.js");
const{reviewSchema}=require("../schema.js");

module.exports.deleteReview=async(req,res)=>{
let {id, reviewId}=req.params;
await Listing.findByIdAndUpdate(id,{$pull:{review:reviewId}});
await Review.findByIdAndDelete(reviewId);
req.flash("success","Review deleted!")
res.redirect(`/listings/${id}`);
}

module.exports.showReview = async (req, res, next) => {
    try {
        const listing = await Listing.findById(req.params.id); // Fetch the listing by ID
        if (!listing) {
            req.flash("error", "Listing not found!");
            return res.redirect("/listings"); // Redirect if listing doesn't exist
        }

        const newReview = new Review(req.body.review); // Create a new review
        newReview.author = req.user._id; // Assign the logged-in user as the author
        listing.review.push(newReview); // Add the review to the listing

        await newReview.save(); // Save the review
        await listing.save(); // Save the updated listing

        // console.log("New review added:", newReview);

        req.flash("success", "New review added!");
        return res.redirect(`/listings/${listing._id}`); // Respond and terminate execution
    } catch (err) {
        next(err); // Pass errors to the error handler
    }
};
