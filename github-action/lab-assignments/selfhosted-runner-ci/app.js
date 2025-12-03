const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Hello from Node.js App deployed via GitHub Actions!");
});

app.get("/health", (req, res) => {
  res.json({ status: "UP" });
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`Node server running on port ${PORT}`);
});
