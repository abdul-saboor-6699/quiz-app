const mongoose = require("mongoose");

const mcqSchema = new mongoose.Schema({
    question: {
        type: String,
        required: true,
        trim: true,
    },
    options: {
        type: [String],
        required: true,
    },
    answer: {
        type: String,
        required: true,
    },
    chapter: {
        type: String,
        required: true,
        trim: true,
    },
    subject: {
        type: String,
        trim: true,
    },
}, { timestamps: true });

module.exports = mongoose.model("MCQ", mcqSchema);
