const express = require("express");
const router = express.Router();
const { v4: uuid } = require("uuid");
const fs = require("fs");

const TOKENS_FILE = "./data/tokens.json";
const CARDS_FILE = "./data/cards.json";

const { filterByConsent } = require("../utils/filterByConsent");
const { audit } = require("../utils/audit");

function load(file) {
  return JSON.parse(fs.readFileSync(file));
}

function save(file, data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

// Create share token
router.post("/:cardId", (req, res) => {
  const tokens = load(TOKENS_FILE);

  const tokenId = uuid();
  const expires = Date.now() + 3 * 60 * 1000;

  tokens.push({
    tokenId,
    cardId: req.params.cardId,
    expires,
    revoked: false,
  });

  save(TOKENS_FILE, tokens);

  audit("TOKEN_CREATED", { cardId: req.params.cardId, tokenId });

  res.json({ token: tokenId, expires });
});

// Present token
router.get("/present/:tokenId", (req, res) => {
  const tokens = load(TOKENS_FILE);
  const token = tokens.find((t) => t.tokenId === req.params.tokenId);

  if (!token) return res.status(404).json({ error: "Invalid token" });
  if (token.revoked) return res.status(403).json({ error: "Token revoked" });
  if (Date.now() > token.expires)
    return res.status(403).json({ error: "Token expired" });

  const cards = load(CARDS_FILE);
  const card = cards.find((c) => c.id === token.cardId);

  const filtered = filterByConsent(card);

  audit("TOKEN_PRESENTED", { tokenId: token.tokenId, cardId: card.id });

  res.json(filtered);
});

// Revoke token
router.put("/revoke/:tokenId", (req, res) => {
  const tokens = load(TOKENS_FILE);
  const token = tokens.find((t) => t.tokenId === req.params.tokenId);

  if (!token) return res.status(404).json({ error: "Token not found" });

  token.revoked = true;
  save(TOKENS_FILE, tokens);

  audit("TOKEN_REVOKED", { tokenId: req.params.tokenId });

  res.json({ message: "Token revoked" });
});

module.exports = router;
