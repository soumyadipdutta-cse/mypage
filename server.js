const express = require("express");
const cors = require("cors");

const app = express();

// Render requires dynamic port
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// API route
app.post("/location", (req, res) => {
  const { lat, lon } = req.body;
  console.log("User Location:", lat, lon);
  res.send("Location received");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});