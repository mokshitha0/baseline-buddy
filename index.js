// file: index.js
import express from "express";
import { features } from "web-features";
import fs from "fs";

const app = express();
const PORT = 5000;

// serve static files (frontend)
app.use(express.static("public"));

// extract fully supported features
const fullySupported = Object.values(features)
  .filter((f) => f.status?.baseline === "high")
  .map((f) => ({
    name: f.name,
    description: f.description || "No description available.",
    spec: f.spec || null,
    status: f.status?.baseline || "unknown",
  }));

// save to JSON
fs.writeFileSync(
  "fully-supported-features.json",
  JSON.stringify(fullySupported, null, 2)
);
console.log("✅ Saved fully supported features to fully-supported-features.json");

// endpoint for frontend
app.get("/features", (req, res) => {
  res.json(fullySupported);
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
