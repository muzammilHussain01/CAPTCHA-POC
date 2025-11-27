const axios = require("axios");
require("dotenv").config();

async function signupController(req, res) {
    console.log("---------------")
    const { firstName, lastName, username, city, state, zip, token } = req.body;

    if (!token) {
        return res.status(400).json({ message: "Captcha token missing" });
    }

    try {
        const secretKey = process.env.RECAPTCHA_SECRET_KEY;
        const verificationURL = `https://www.google.com/recaptcha/api/siteverify?secret=${secretKey}&response=${token}`;

        const response = await axios.post(verificationURL, {});
        const data = response.data;

        if (!data.success) {
            return res.status(400).json({ message: "Captcha verification failed" });
        }

        return res.status(200).json({
            message: "Signup successful",
            data: { firstName, lastName, username, city, state, zip }
        });

    } catch (error) {
        console.error("ERROR:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

module.exports = signupController;
