const express = require("express");
const cors = require("cors");
const { translate } = require("@vitalets/google-translate-api");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Serve frontend files
app.use(express.static(path.join(__dirname, "public")));

// Translation API
app.post("/translate", async (req, res) => {

    try {

        const { text, from, to } = req.body;

        if (!text) {
            return res.status(400).json({
                translatedText: "Please enter some text."
            });
        }

        const result = await translate(text, {
            from,
            to
        });

        res.json({
            translatedText: result.text
        });

    } catch (err) {

        console.error(err);

        res.status(500).json({
            translatedText: "Translation Failed"
        });

    }

});

app.listen(PORT, () => {

    console.log(`Server running at http://localhost:${PORT}`);

});