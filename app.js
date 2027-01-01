//      ----- REQUIREMENTS -----
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const port = 8080;
const MONGO_URL = 'mongodb://127.0.0.1:27017/wanderlust';
const path = require('path');
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const ExpressError = require("./util/ExpressError.js");
const { listingSchema } = require("./schema.js");
const listings = require("./routes/listing.js");
const reviews = require("./routes/review.js"); 



//     ----- SETUPS -------
app.set("view engine" , "ejs");
app.set("views", path.join(__dirname , "views"));
app.use(express.urlencoded({extended : true}));
app.use(methodOverride("_method"));
app.engine('ejs',ejsMate);
app.use(express.static(path.join(__dirname,"/public")));
app.get("/", (req, res) => {
    res.redirect("/listings");
});

//      ----- MONGOOSE -----
async function main() {
  await mongoose.connect(MONGO_URL);
}

main().then(()=>{
    console.log("connection with mongo is formed");
}).catch((err)=>{
    console.log(err);
});



// ----- LISTENING ------

app.listen(port , ()=>{
    console.log("app is listening on port : 8080");
})



//   ------  ROUTE USES ------


app.use("/listings",listings);
app.use("/listings/:id/reviews",reviews);



/// -------- ERROR HANDLERS AT THE END -----------
app.use((req, res) => {
    res.status(404).render("error.ejs", {message: "Page Not Found!"});
});

app.use((err,req,res,next)=>{
    let{statusCode = 500 ,message = "Something Went Wrong !!"} = err;
    res.status(statusCode).render("error.ejs",{message});
})

