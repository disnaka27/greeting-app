const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));

let userName = "";

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "index.html"));
});

app.post("/submit", (req, res) => {
    userName = req.body.name;
    res.redirect("/greeting");
});

app.get("/greeting", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "greeting.html"));
});

app.get("/getName", (req, res) => {
    res.json({ name: userName });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:3000`);
});