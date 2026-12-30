const bedrockEngine = {
  name: "DONUT CLIENT PRO BEDROCK ENGINE",
  status: "initialising",
  server: {
    host: "Donutsmp.net",
    port: 19132,
    edition: "Bedrock"
  },
  features: {
    protocolCheck: true,
    playerData: false,
    chunkAnalysis: false,
    liveConnection: false
  }
};

function getEngineStatus() {
  return bedrockEngine;
}

module.exports = { getEngineStatus };
