const express = require("express");
const { getEngineStatus } = require("./bedrock");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    name: "DONUT CLIENT PRO ENGINE",
    status: "online",
    version: "1.1.0"
  });
});

app.get("/health", (req, res) => {
  res.json({
    status: "healthy",
    minecraftConnection: "not connected",
    chunkScanner: "not started"
  });
});

app.get("/bedrock/status", (req, res) => {
  res.json(getEngineStatus());
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`DONUT CLIENT PRO running on port ${PORT}`);
});
app.post("/gameplay/ingest", (req, res) => {
  const token = req.headers["x-ingest-token"];

  if (token !== process.env.GAMEPLAY_INGEST_TOKEN) {
    return res.status(401).json({ error: "Unauthorised" });
  }

  res.json({
    status: "received",
    message: "Gameplay data receiver is ready"
  });
});
