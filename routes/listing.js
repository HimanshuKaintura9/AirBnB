const express = require("express");
const router = express.Router();
const wrapAsync = require("../util/wrapAsync.js");
const { listingSchema } = require("../schema.js");
const ExpressError = require("../util/ExpressError.js");
const Listing = require("../models/listing.js");




const validateListing = (req,res,next) => {
    let {error} = listingSchema.validate(req.body);
    if(error){
        let errMsg = error.details.map((el)=>el.message).join(",");
        throw new ExpressError(400,errMsg);
    }
    else{
        next();
    }
}


//     ------- INDEX ROUTE --------
router.get("/" ,async (req,res) => {
    const allListings = await Listing.find({});    
    res.render("listings/index.ejs" , {allListings});
});

//  ----- NEW ROUTE ------
router.get("/new", (req,res) => {
    res.render("listings/new.ejs");
    // res.redirect("/listings");
})

//  ------ CREATE ROUTE ------
router.post("/", wrapAsync(async (req,res,next) =>{
    const { error } = listingSchema.validate(req.body);
    if (error) {
        throw new ExpressError(400, error.details[0].message);
    }

    const { listing } = req.body;
    let newListing = new Listing(listing);

    await newListing.save();
    res.redirect("/listings");
    })
);
    
// ------ SHOW ROUTE -----
router.get("/:id" ,async (req,res) => {
    let {id} = req.params;
    const needed = await Listing.findById(id).populate("reviews");
    res.render("listings/show.ejs",{needed});
})

// -----  EDIT ROUTE -------
router.get("/:id/edit" ,async (req,res) =>{
    let {id} = req.params;
    const needed = await Listing.findById(id);
    res.render("listings/edit.ejs",{needed});
})
// ---- UPDATE ROUTE ------
router.put("/:id" ,async (req,res) => {
    let {id} = req.params;
    await Listing.findByIdAndUpdate(id,{...req.body.needed});
    res.redirect("/listings");
})

//  ----- DELETE ROUTE ------
router.delete("/:id", wrapAsync(async (req, res) => {
    const deletedListing = await Listing.findByIdAndDelete(req.params.id);
    if (!deletedListing) {
        throw new ExpressError(404, "Listing not found");
    }

    res.redirect("/listings");
}));


    module.exports = router;