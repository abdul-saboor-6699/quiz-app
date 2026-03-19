const mongoose = require("mongoose");

const testResultSchema = new mongoose.Schema({
    username: { type: String, required: true }, // optional, or can be userID if you have auth
    subject: { type: String, required: true },
    chapter: { type: String, required: true },
    score: { type: Number, required: true },
    total: { type: Number, required: true },
    date: { type: Date, default: Date.now }
});

module.exports = mongoose.model("TestResult", testResultSchema);