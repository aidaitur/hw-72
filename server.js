const express = require("express");
const { Vigenere } = require("caesar-salad");

const app = express();
const port = 8000;

const PASSWORD = "password";

app.get("/encode/:text", (req, res) => {
    const text = req.params.text.toLowerCase();
    const encoded = Vigenere.encrypt(text, PASSWORD);
    res.send(encoded);
});

app.get("/decode/:text", (req, res) => {
    const text = req.params.text.toLowerCase();
    const decoded = Vigenere.decrypt(text, PASSWORD);
    res.send(decoded);
});

app.get("/:text", (req, res) => {
    res.send(req.params.text);
});

app.listen(port, () => {
    console.log("Server running on port " + port);
});
