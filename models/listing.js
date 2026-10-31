const mongoose = require("mongoose");

const Schema = mongoose.Schema;
const listingSchema = new Schema({
    title : {
        type : String,
        required : true
    },
    description : {
        type : String,
        required : true
    },
    image: {
    filename: {
        type: String,
        default: "listingimage"
    },
    url: {
        type: String,
        default: "https://images.unsplash.com/photo-1706215647665-b55d7a853fd5?fm=jpg&q=60&w=3000&auto=format&fit=crop"
    }
    },
    price : {
        type : Number,
        required : true
    },
    location  : {
        type : String,
        required : true
    },
    country : {
        type : String,
        required : true
    }
});

const Listing = mongoose.model("Listing" , listingSchema);
module.exports = Listing;