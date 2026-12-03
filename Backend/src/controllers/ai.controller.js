
const aiService = require("../services/ai.service");

module.exports.getResponse = async (req, res) => {
    try {
        const code = req.body.code;

        if (!code || !code.trim()) {
            return res.status(400).send("Code is required");
        }

        // Generate AI review
        const response = await aiService(code);

        // Send AI review to frontend
        res.send(response);

    } catch (error) {
        console.error("Error:", error);
        res.status(500).send("Unable to review code");
    }
};
