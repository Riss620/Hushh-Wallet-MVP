const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Import route files
app.use("/cards", require("./routes/cards"));
app.use("/consent", require("./routes/consent"));
app.use("/share", require("./routes/share"));
app.use("/audit", require("./routes/audit"));

// Start server
app.listen(5000, () => console.log("Backend running on port 5000"));
