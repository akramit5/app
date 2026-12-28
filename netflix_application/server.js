
const express = require("express");
const path = require("path");

const app = express();
const PORT = 80;

// Serve frontend files from public directory
app.use(express.static(path.join(__dirname, "public")));

// Home page
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`AkramFlix running on port ${PORT}`);
});

