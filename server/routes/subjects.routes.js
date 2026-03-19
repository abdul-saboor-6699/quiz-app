const express = require("express");
const router = express.Router();
const Subject = require("../src/models/subject.model");

// Add a new subject
router.post("/", async (req, res) => {
    try {
        const subject = new Subject(req.body);
        await subject.save();
        res.status(201).json(subject);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Get all subjects
router.get("/", async (req, res) => {
    try {
        const subjects = await Subject.find();
        res.json(subjects);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Delete a subject
router.delete("/:id", async (req, res) => {
    try {
        await Subject.findByIdAndDelete(req.params.id);
        res.json({ message: "Subject deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;