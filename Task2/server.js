const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files
app.use(express.static(path.join(__dirname, "public")));

// POST API
app.post("/create-profile", (req, res) => {
    const { name, bio, imageUrl } = req.body;

    // Create profile object
    const profileData = {
        name,
        bio,
        imageUrl
    };

    // Send response
    res.json({
        success: true,
        profile: profileData
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});