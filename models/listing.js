const mongoose = require("mongoose");
const Review = require("./reviews.js")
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
        required : true,
        min : 0
    },
    location  : {
        type : String,
        required : true
    },
    country : {
        type : String,
        required : true
    },
    reviews : [
        {
            type : Schema.Types.ObjectId,
            ref : 'Reviews'
        }
    ]
});

listingSchema.post("findOneAndDelete", async (listing) => {
    if (listing) {
        await Review.deleteMany({ _id: { $in: listing.reviews } });
    }
});

const Listing = mongoose.model("Listing" , listingSchema);
module.exports = Listing;