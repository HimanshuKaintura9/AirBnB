const mongoose = require('mongoose');
const initData = require("./data.js");
const Listing = require('../models/listing.js');

const MONGO_URL = 'mongodb://127.0.0.1:27017/wanderlust';

async function main() {
    await mongoose.connect(MONGO_URL);
    console.log("Connection with MongoDB is formed");

    await initDB();

    await mongoose.connection.close();
}

const initDB = async () => {
    await Listing.deleteMany({});
    console.log("Old listings deleted");

    await Listing.insertMany(initData.data);
    console.log("New data was initialised");
};

main().catch(async (err) => {
    console.log(err);
    await mongoose.connection.close();
});
