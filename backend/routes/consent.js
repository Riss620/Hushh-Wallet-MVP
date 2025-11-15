const express = require("express");
const router = express.Router();
const fs = require("fs");
const { audit } = require("../utils/audit");

const CARDS_FILE = "./data/cards.json";

function load() {
  return JSON.parse(fs.readFileSync(CARDS_FILE));
}

function save(data) {
  fs.writeFileSync(CARDS_FILE, JSON.stringify(data, null, 2));
}

router.put("/:id", (req, res) => {
  const cards = load();
  const card = cards.find((c) => c.id === req.params.id);

  if (!card) return res.status(404).json({ error: "Card not found" });

  card.consent = req.body.consent;
  save(cards);

  audit("CONSENT_UPDATED", { id: req.params.id, newConsent: req.body.consent });

  res.json({ message: "Consent updated", card });
});

module.exports = router;
