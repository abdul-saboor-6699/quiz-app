const express = require("express");
const router = express.Router();
const Chapter = require("../src/models/chapter.model");
const Subject = require("../src/models/subject.model");

// Add a new chapter
router.post("/", async (req, res) => {
    try {
        const subjectExists = await Subject.findOne({ name: req.body.subject });
        if (!subjectExists) return res.status(400).json({ error: "Subject not found" });

        const chapter = new Chapter({ name: req.body.name, subject: req.body.subject });
        await chapter.save();
        res.status(201).json(chapter);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Get all chapters (optionally filter by subject name)
router.get("/", async (req, res) => {
    try {
        const filter = {};
        if (req.query.subject) filter.subject = req.query.subject;
        const chapters = await Chapter.find(filter);
        res.json(chapters);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Delete a chapter
router.delete("/:id", async (req, res) => {
    try {
        await Chapter.findByIdAndDelete(req.params.id);
        res.json({ message: "Chapter deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;