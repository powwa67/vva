const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Allow your GitHub Pages game to talk to this server
app.use(cors({
    origin: '*' // Ideally, change '*' to your specific GitHub Pages URL later for extra security
}));

app.get('/', (req, res) => {
    res.send('Powa Vault is Active.');
});

// The Secret Endpoint
app.get('/claim-reward', (req, res) => {
    // SECURITY NOTE: In a professional app, we would verify a token here.
    // For now, we are just hiding the key from "View Source".
    
    // Get the key from the secure environment variable
    const secretKey = process.env.DAILY_API_KEY;

    if (!secretKey) {
        return res.status(500).json({ error: "Server misconfiguration: Key not found." });
    }

    res.json({ key: secretKey });
});

app.listen(PORT, () => {
    console.log(`Vault is running on port ${PORT}`);
});