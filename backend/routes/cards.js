const express = require("express");
const router = express.Router();
const fs = require("fs");

const CARDS_FILE = "./data/cards.json";

function load() {
  return JSON.parse(fs.readFileSync(CARDS_FILE));
}

router.get("/", (req, res) => {
  res.json(load());
});

router.get("/:id", (req, res) => {
  const cards = load();
  const card = cards.find((c) => c.id === req.params.id);
  if (!card) return res.status(404).json({ error: "Card not found" });
  res.json(card);
});

module.exports = router;
