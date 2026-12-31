//      ----- REQUIREMENTS -----
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const ejs = require("ejs");
const port = 8080;
const Listing = require("./models/listing.js");
const MONGO_URL = 'mongodb://127.0.0.1:27017/wanderlust';
const path = require('path');
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const wrapAsync = require("./util/wrapAsync.js");
const ExpressError = require("./util/ExpressError.js");
const { listingSchema } = require("./schema.js");
const Reviews = require("./models/reviews.js"); 
//     ----- SETUPS -------
app.set("view engine" , "ejs");
app.set("views", path.join(__dirname , "views"));
app.use(express.urlencoded({extended : true}));
app.use(methodOverride("_method"));
app.engine('ejs',ejsMate);
app.use(express.static(path.join(__dirname,"/public")));

//      ----- MONGOOSE -----
async function main() {
  await mongoose.connect(MONGO_URL);
}

main().then(()=>{
    console.log("connection with mongo is formed");
}).catch((err)=>{
    console.log(err);
});

app.listen(port , ()=>{
    console.log("app is listening on port : 8080");
})
//     ------- ROOT --------
// ------- ROOT ROUTE --------
app.get("/", (req, res) => {
    res.send(`
        <h1>This is root!!</h1>
        <a href="/listings">
            Go to Main Content
        </a>
    `);
});

//     ------- INDEX ROUTE --------
app.get("/listings" ,async (req,res) => {
    const allListings = await Listing.find({});    
    res.render("listings/index.ejs" , {allListings});
});

//  ----- NEW ROUTE ------
app.get("/listings/new", (req,res) => {
    res.render("listings/new.ejs");
    // res.redirect("/listings");
})

//  ------ CREATE ROUTE ------
app.post("/listings", wrapAsync(async (req,res,next) =>{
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
app.get("/listings/:id" ,async (req,res) => {
    let {id} = req.params;
    const needed = await Listing.findById(id).populate("reviews");
    res.render("listings/show.ejs",{needed});
})

// -----  EDIT ROUTE -------
app.get("/listings/:id/edit" ,async (req,res) =>{
    let {id} = req.params;
    const needed = await Listing.findById(id);
    res.render("listings/edit.ejs",{needed});
})
// ---- UPDATE ROUTE ------
app.put("/listings/:id" ,async (req,res) => {
    let {id} = req.params;
    await Listing.findByIdAndUpdate(id,{...req.body.needed});
    res.redirect("/listings");
})

//  ----- DELETE ROUTE ------
app.delete("/listings/:id", wrapAsync(async (req, res) => {
    const deletedListing = await Listing.findByIdAndDelete(req.params.id);
    if (!deletedListing) {
        throw new ExpressError(404, "Listing not found");
    }

    res.redirect("/listings");
}));



//  -----  REVIEWS ROUTE  -------

app.post("/listings/:id/reviews",wrapAsync(async(req,res)=>{
    let listing = await Listing.findById(req.params.id);
    let newReview = new Reviews(req.body.review);

    listing.reviews.push(newReview);

    await newReview.save();
    await listing.save();
    console.log("New Review Saved");
    res.redirect(`/listings/${listing._id}`);
}));



//    -----    DELETE REVIEW ROUTE -----

    app.delete("/listings/:id/reviews/:reviewId",wrapAsync(async(req,res)=>{
        let {id,reviewId} = req.params;
        await Listing.findByIdAndUpdate(id,{$pull : {Reviews : reviewId}});
        await Reviews.findByIdAndDelete(reviewId)
        res.redirect(`/listings/${id}`);
    }))



/// -------- ERROR HANDLERS AT THE END -----------
app.use((req, res) => {
    res.status(404).render("error.ejs", {message: "Page Not Found!"});
});

app.use((err,req,res,next)=>{
    let{statusCode = 500 ,message = "Something Went Wrong !!"} = err;
    res.status(statusCode).render("error.ejs",{message});
})

