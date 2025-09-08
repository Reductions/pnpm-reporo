// echo-server.js
const http = require("http");

const server = http.createServer((req, res) => {
  let body = [];
  req.on("data", chunk => body.push(chunk));
  req.on("end", () => {
    body = Buffer.concat(body).toString();

    // Send back method, url, headers and body
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({
      method: req.method,
      url: req.url,
      headers: req.headers,
      body: body
    }, null, 2));
  });
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Echo server running at http://localhost:${PORT}/`);
});
