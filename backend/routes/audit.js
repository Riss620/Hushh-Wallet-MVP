const express = require("express");
const fs = require("fs");
const router = express.Router();

const AUDIT_FILE = "./data/audit.json";

router.get("/", (req, res) => {
  const logs = JSON.parse(fs.readFileSync(AUDIT_FILE));
  res.json(logs);
});

module.exports = router;
