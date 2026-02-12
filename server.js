const express = require("express");
const { Vigenere } = require("caesar-salad");

const app = express();
const port = 8000;

const PASSWORD = "password";


app.get("/echo/:text", (req, res) => {
    res.send(req.params.text);
});

app.get("/encode/:text", (req, res) => {
    const text = req.params.text;
    const encoded = Vigenere.Cipher(PASSWORD).crypt(text);
    res.send(encoded);
});

app.get("/decode/:text", (req, res) => {
    const text = req.params.text;
    const decoded = Vigenere.Decipher(PASSWORD).crypt(text);
    res.send(decoded);
});

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
