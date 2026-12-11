const http = require("http");
const fs = require("fs");
const os = require("os");
const path = require("path");

const PORT = Number(process.env.PORT) || 3000;
const STATS_FILE = path.join(__dirname, "party-stats.json");
const docs = Object.create(null);
const clients = new Set();

try {
  const saved = JSON.parse(fs.readFileSync(STATS_FILE, "utf8"));
  if (saved && typeof saved === "object" && !Array.isArray(saved)) {
    for (const [id, stats] of Object.entries(saved)) {
      if (/^[a-zA-Z0-9_-]+$/.test(id) && stats && typeof stats === "object" && !Array.isArray(stats)) {
        docs[`stats/${id}`] = stats;
      }
    }
  }
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}

function saveStats() {
  const stats = {};
  for (const [key, value] of Object.entries(docs)) {
    if (key.startsWith("stats/")) stats[key.slice(6)] = value;
  }
  const temporary = `${STATS_FILE}.tmp`;
  fs.writeFileSync(temporary, JSON.stringify(stats));
  fs.renameSync(temporary, STATS_FILE);
}

function broadcast() {
  const message = `data: ${JSON.stringify(docs)}\n\n`;
  for (const client of clients) client.write(message);
}

http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/stream") {
    res.writeHead(200, {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive"
    });
    clients.add(res);
    res.write(`data: ${JSON.stringify(docs)}\n\n`);
    req.on("close", () => clients.delete(res));
    return;
  }

  if (req.method === "POST" && req.url === "/set") {
    let body = "";
    req.on("data", chunk => {
      body += chunk;
      if (body.length > 1e6) req.destroy();
    });
    req.on("end", () => {
      let payload;
      try {
        payload = JSON.parse(body);
      } catch {
        res.writeHead(400).end();
        return;
      }
      try {
        const { p, d, merge } = payload;
        if (typeof p !== "string"
            || (!/^rooms\/[A-Z0-9]{4}(\/[a-zA-Z0-9_-]+)*$/.test(p) && !/^stats\/[a-zA-Z0-9_-]+$/.test(p))
            || !d || typeof d !== "object" || Array.isArray(d)) {
          res.writeHead(400).end();
          return;
        }
        docs[p] = merge ? { ...(docs[p] || {}), ...d } : d;
        if (p.startsWith("stats/")) saveStats();
        broadcast();
        res.writeHead(204).end();
      } catch (error) {
        console.error("Could not save game data:", error);
        res.writeHead(500).end();
      }
    });
    return;
  }

  if (req.method === "GET" && (req.url === "/" || req.url.startsWith("/?") || req.url.startsWith("/#"))) {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(fs.readFileSync(path.join(__dirname, "index.html")));
    return;
  }

  res.writeHead(404).end();
}).listen(PORT, "0.0.0.0", () => {
  console.log("\n🎉 Parti Odası açık! Arkadaşların şu adreslerden girebilir:\n");
  for (const addresses of Object.values(os.networkInterfaces())) {
    for (const address of addresses || []) {
      if (address.family === "IPv4" && !address.internal) {
        console.log(`   http://${address.address}:${PORT}`);
      }
    }
  }
  console.log(`\nKendin için: http://localhost:${PORT}\n(Durdurmak için Ctrl+C)\n`);
});
