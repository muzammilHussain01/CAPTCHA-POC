// index.js
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const axios = require("axios");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors()); // Allow requests from frontend
app.use(express.json()); // Parse JSON request body

// Sample Signup Route
app.post("/register", async (req, res) => {
    const { firstName, lastName, username, city, state, zip, token } = req.body;
    console.log(token)

    if (!token) {
        return res.status(400).json({ message: "Captcha token missing" });
    }

    try {
        // Verify reCAPTCHA token with Google
        const secretKey = process.env.RECAPTCHA_SECRET_KEY; // Put your secret key in .env
        const verificationURL = `https://www.google.com/recaptcha/api/siteverify?secret=${secretKey}&response=${token}`;

        const response = await axios.post(verificationURL);
        const data = response.data;

        if (!data.success) {
            return res.status(400).json({ message: "Captcha verification failed" });
        }

        // Here you can save user info to your database
        console.log("User data verified:", { firstName, lastName, username, city, state, zip });

        res.status(200).json({ message: "Signup successful" });
    } catch (error) {
        console.error("Error verifying captcha:", error.message);
        res.status(500).json({ message: "Internal server error" });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
