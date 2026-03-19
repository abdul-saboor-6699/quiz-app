// server/src/db/db.js
const mongoose = require("mongoose");

async function connectDB() {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/mcqsDB");
        console.log("MongoDB Connected");
    } catch (err) {
        console.error("MongoDB connection failed:", err);
    }
}

module.exports = connectDB; 