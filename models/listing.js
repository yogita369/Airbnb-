// will make model here and then will export that and use in main index file

const mongoose=require("mongoose");
const Schema=mongoose.Schema;
const Review = require("./review.js");
const { types } = require("joi");


const listingSchema =new Schema({
    title:{
        type:String,
        required:true,
    },
    description:String,
    // categories: String,
    // filters: { 
    //     type: [String], 
    //     default: [] },
    
    image:{
        url:String,
        filename:String,
    },
    price:Number,
    location:String,
    country:String,
    review:[
        {
            type:Schema.Types.ObjectId,
            ref:"Review",
        }
    ],
    geometry: {  
        type: { type: String, enum: ["Point"], default: "Point" },
        coordinates: { type: [Number], default: [0, 0] } // [longitude, latitude]
    },
    owner:{
        type:Schema.Types.ObjectId,
        ref:"User",
    },
});





//mongoose middleware to delete reviews as listing is deleted
listingSchema.post("findOneAndDelete",async(listing)=>{
if(listing){
    await Review.deleteMany({_id:{$in:listing.review}});
}
});


const Listing=mongoose.model("Listing",listingSchema);
module.exports=Listing;

