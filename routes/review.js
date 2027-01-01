const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../util/wrapAsync.js");
const { reviewSchema } = require("../schema.js");
const ExpressError = require("../util/ExpressError.js");
const Reviews = require("../models/reviews.js"); 
const Listing = require("../models/listing.js");




const validateReview  = (req,res,next) => {
    let {error} = reviewSchema.validate(req.body);
    if(error){
        let errMsg = error.details.map((el)=>el.message).join(",");
        throw new ExpressError(400,errMsg);
    }
    else{
        next();
    }
}




router.post("/", validateReview, wrapAsync(async(req,res)=>{
    let listing = await Listing.findById(req.params.id);
    if (!listing) {
        throw new ExpressError(404, "Listing not found");
    }

    let newReview = new Reviews(req.body.review);

    listing.reviews.push(newReview);

    await newReview.save();
    await listing.save();
    console.log("New Review Saved");
    res.redirect(`/listings/${listing._id}`);
}));



//    -----    DELETE REVIEW ROUTE -----

    router.delete("/:reviewId",wrapAsync(async(req,res)=>{
        let {id,reviewId} = req.params;
        await Listing.findByIdAndUpdate(id,{$pull : {reviews : reviewId}});
        await Reviews.findByIdAndDelete(reviewId)
        res.redirect(`/listings/${id}`);
    }))


    module.exports = router;