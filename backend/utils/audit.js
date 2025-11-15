const fs = require("fs");
const { v4: uuid } = require("uuid");

const AUDIT_FILE = "./data/audit.json";

function audit(action, details) {
  const logs = JSON.parse(fs.readFileSync(AUDIT_FILE));
  logs.push({
    id: uuid(),
    timestamp: new Date().toISOString(),
    action,
    details,
  });
  fs.writeFileSync(AUDIT_FILE, JSON.stringify(logs, null, 2));
}

module.exports = { audit };
