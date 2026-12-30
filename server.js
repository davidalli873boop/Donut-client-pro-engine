const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    name: "DONUT CLIENT PRO ENGINE",
    status: "online",
    version: "1.0.0",
    message: "Engine API is running"
  });
});

app.get("/health", (req, res) => {
  res.json({
    status: "healthy",
    minecraftConnection: "not connected",
    chunkScanner: "not started"
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`DONUT CLIENT PRO running on port ${PORT}`);
});
