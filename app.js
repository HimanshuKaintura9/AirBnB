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
app.post("/listings", async (req,res) =>{
    let {title,description,image,url,price,location,country} = req.body;
    let newListing = new Listing({
        title: title,
        description: description,
        image: image,
        url: url,
        price: price,
        location: location,
        country: country
    });

    await newListing.save();
    res.redirect("/listings");
})

// ------ SHOW ROUTE -----
app.get("/listings/:id" ,async (req,res) => {
    let {id} = req.params;
    const needed = await Listing.findById(id);
    res.render("listings/show.ejs",{needed});
})

// -----  EDIT ROUTE -------
app.get("/listings/:id/edit" ,async (req,res) =>{
    let {id} = req.params;
    const needed = await Listing.findById(id);
        // console.log(needed.image);
        // console.log(needed.image.url);
    res.render("listings/edit.ejs",{needed});
})
// ---- UPDATE ROUTE ------
app.put("/listings/:id" ,async (req,res) => {
    let {id} = req.params;
    await Listing.findByIdAndUpdate(id,{...req.body.needed});
    res.redirect("/listings");
})

//  ----- DELETE ROUTE ------
app.delete("/listings/:id" ,async (req,res) =>{
    let {id} = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    res.redirect("/listings");
})

