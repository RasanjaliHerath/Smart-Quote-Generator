const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 8080;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve frontend
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

// Quotes database
const quotesDB = {
    life: [
        "Life is what happens when you're busy making other plans.",
        "To live is the rarest thing in the world. Most people exist, that is all.",
        "Life is really simple, but we insist on making it complicated."
    ],
    success: [
        "Success usually comes to those who are too busy to be looking for it.",
        "Don't be afraid to give up the good to go for the great.",
        "Success is not in what you have, but who you are."
    ],
    motivation: [
        "Push yourself, because no one else is going to do it for you.",
        "Do something today that your future self will thank you for.",
        "Great things never come from comfort zones."
    ],
    humor: [
        "I'm not arguing, I'm just explaining why I'm right.",
        "I intend to live forever. So far, so good.",
        "Why don’t scientists trust atoms? Because they make up everything!"
    ]
};

// Generate random quote
app.post("/generate", (req, res) => {
    const { category, keyword } = req.body;

    if(!category || !quotesDB[category]){
        return res.json({ success: false, error: "Invalid category selected!" });
    }

    let quoteList = quotesDB[category];

    // Filter quotes by keyword if provided
    let filteredQuotes = keyword
        ? quoteList.filter(q => q.toLowerCase().includes(keyword.toLowerCase()))
        : quoteList;

    // Pick random quote
    let finalQuote;
    if(filteredQuotes.length > 0){
        finalQuote = filteredQuotes[Math.floor(Math.random() * filteredQuotes.length)];
    } else {
        finalQuote = "No quote found for the given keyword. Try another!";
    }

    res.json({
        success: true,
        category,
        keyword: keyword || null,
        quote: finalQuote,
        generatedAt: new Date().toLocaleString()
    });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));


