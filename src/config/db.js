const mongoose = require("mongoose");
require("dotenv").config();

const MONGO_URI = process.env.MONGO_URI

const connectDatabase = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log("Connected to the database")
    } catch (error) {
        console.error("Mongodb connection failure", error);
        process.exit(1)
    }
};

module.exports = connectDatabase;