// server.js
const express = require("express");
const path = require("path");
const ejsMate = require("ejs-mate");

const app = express();

// IMPORTANT POUR RAILWAY
const PORT = process.env.PORT || 3000;

// Activer ejs-mate pour les layouts
app.engine("ejs", ejsMate);

// Définir EJS comme moteur de vues
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Fichiers statiques (CSS, JS, images…)
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.get("/", (req, res) => {
  res.render("index", { title: "Accueil – P4C Social Research" });
});

app.get("/about", (req, res) => {
  res.render("about", { title: "À propos – P4C Social Research" });
});

app.get("/programmes", (req, res) => {
  res.render("programmes", { title: "Programmes – P4C Social Research" });
});

app.get("/contact", (req, res) => {
  res.render("contact", { title: "Contact – P4C Social Research" });
});

// Démarrer le serveur
app.listen(PORT, "0.0.0.0", () => {
  console.log(`🌍 P4C en ligne sur port ${PORT} (Railway/Prod ready)`);
});
