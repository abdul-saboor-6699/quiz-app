const express = require("express");
const cors = require("cors");
const path = require("path");
const connectDB = require("./db/db"); // your db connection
const subjectsRouter = require("../routes/subjects.routes");
const chaptersRouter = require("../routes/chapters.routes");
const mcqsRouter = require("../routes/mcqs.routes");
const resultsRouter = require("../routes/results.routes");

const app = express();
app.use(cors());
app.use(express.json());

// Serve static frontend files from client/
app.use(express.static(path.join(__dirname, "../../client")));

connectDB();

// Routes
app.use("/api/subjects", subjectsRouter);
app.use("/api/chapters", chaptersRouter);
app.use("/api/mcqs", mcqsRouter);
app.use("/api/results", resultsRouter);

// For any other route (excluding APIs), return index.html (SPA style)
app.use((req, res) => {
    res.sendFile(path.join(__dirname, '../../client/index.html'));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));