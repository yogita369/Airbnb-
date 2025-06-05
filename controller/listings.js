const Listing = require("../models/listing.js");
// const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');




const{listingSchema}=require("../schema.js");

module.exports.index =async(req,res)=>{
    const allListings =await  Listing.find({});
    res.render("listings/index.ejs", {allListings});
};

module.exports.renderNewForm=
(req,res)=>{
res.render("listings/new.ejs");
}

module.exports.showNewForm=async(req,res)=>{
    let{id}=req.params;
    const show = await Listing.findById(id)
    .populate({
        path: "review",
        populate: {
          path: "author", // Nested populate
        },
        })
        .populate("owner")
        .setOptions({ strictPopulate: false });
    if(!show){
        req.flash("error","requested listing does not exsist!");
        res.redirect("/listings");
    }
    res.render("listings/show.ejs",{show});
};



module.exports.CreateForm=async (req,res , next)=>{   
    let url =req.file.path;
    let filename = req.file.filename;
    // console.log( url ,"..",filename);
        let result= listingSchema.validate(req.body);//schema validator (joi)
        
        const neListing=new Listing(req.body.listing);
        neListing.owner=req.user._id;
        neListing.image={url,filename};
        // res.json({ message: "Listing added", categories });
        await neListing.save();
    req.flash("success","New listing created!")
        res.redirect("/listings");
}

module.exports.editForm =async(req,res)=>{
    let{id}=req.params;
    const show = await Listing.findById(id);
    if(!show){
        req.flash("error","requested listing does not exsist!");
        res.redirect("/listings");
    }
    let originalImageUrl=show.image.url;
    originalImageUrl=originalImageUrl.replace("/upload","/upload/w_250")
    res.render("listings/edit.ejs",{show ,  originalImageUrl });
}

module.exports.updateForm =async(req,res)=>{
    let{id}=req.params;
    let listing = await Listing.findByIdAndUpdate(id,{...req.body.listing});
    
    if(typeof req.file!== "undefined"){
        let url =req.file.path;
        let filename = req.file.filename;
        listing.image={url , filename}
        await listing.save();
    }
    req.flash("success","listing updated!")
    res.redirect(`/listings/${id}`);
}

module.exports.distroy =async(req,res)=>{
    let{id}= req.params;
    let deleteListing =await Listing.findByIdAndDelete(id);
    console.log(deleteListing);
    req.flash("success"," listing deleted!")
    res.redirect("/listings");
}

