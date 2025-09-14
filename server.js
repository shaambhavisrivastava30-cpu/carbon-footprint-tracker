const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

let history = [];

app.post("/save", (req, res) => {
  history.push(req.body);
  console.log("Saved entry:", req.body);
  res.json({message: "Data saved"});
});

app.get("/history", (req, res) => {
  res.json(history);
});

app.listen(PORT, () => {
  console.log(`🌍 Carbon Footprint Tracker running at http://localhost:${PORT}`);
});