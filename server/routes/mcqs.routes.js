const express = require("express");
const router = express.Router();
const MCQ = require("../src/models/mcq.model");
const Chapter = require("../src/models/chapter.model");

// Add a new MCQ
router.post("/", async (req, res) => {
    try {
        const chapterDoc = await Chapter.findOne({ name: req.body.chapter });
        if (!chapterDoc) return res.status(400).json({ error: "Chapter not found" });

        const mcq = new MCQ({
            question: req.body.question,
            options: req.body.options,
            answer: req.body.answer,
            chapter: req.body.chapter,
            subject: chapterDoc.subject,
        });
        await mcq.save();
        res.status(201).json(mcq);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Get all MCQs (optionally filter by chapter or subject)
router.get("/", async (req, res) => {
    try {
        const filter = {};
        if (req.query.chapter) filter.chapter = req.query.chapter;
        if (req.query.subject) filter.subject = req.query.subject;
        const mcqs = await MCQ.find(filter);
        res.json(mcqs);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Delete an MCQ
router.delete("/:id", async (req, res) => {
    try {
        await MCQ.findByIdAndDelete(req.params.id);
        res.json({ message: "MCQ deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;