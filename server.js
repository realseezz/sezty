const http = require("http");
const fs = require("fs");
const os = require("os");
const path = require("path");

const PORT = Number(process.env.PORT) || 3000;
const docs = Object.create(null);
const clients = new Set();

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
      try {
        const { p, d, merge } = JSON.parse(body);
        if (typeof p !== "string" || !/^rooms\/[A-Z0-9]{4}(\/[a-zA-Z0-9_-]+)*$/.test(p)
            || !d || typeof d !== "object" || Array.isArray(d)) {
          res.writeHead(400).end();
          return;
        }
        docs[p] = merge ? { ...(docs[p] || {}), ...d } : d;
        broadcast();
        res.writeHead(204).end();
      } catch {
        res.writeHead(400).end();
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
