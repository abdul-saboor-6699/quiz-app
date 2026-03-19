const express = require("express");
const router = express.Router();
const TestResult = require("../src/models/testResult.model");

// Add a new result
router.post("/", async (req, res) => {
    try {
        const { username, subject, chapter, score, total } = req.body;
        const result = new TestResult({ username, subject, chapter, score, total });
        await result.save();
        res.status(201).json({ message: "Result saved", result });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get all results
router.get("/", async (req, res) => {
    try {
        const results = await TestResult.find().sort({ date: -1 });
        res.json(results);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;