import http from "http";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3001;

const server = http.createServer((req, res) => {
  let filePath = "";

  if (req.url === "/home") {
    filePath = path.join(__dirname, "pages", "home.html");
  } else if (req.url === "/contact") {
    filePath = path.join(__dirname, "pages", "contact.html");
  } else {
    res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
    res.end("<h1>404 - Сторінку не знайдено</h1>");
    return;
  }

  fs.readFile(filePath, "utf8", (err, data) => {
    if (err) {
      res.writeHead(500, { "Content-Type": "text/html; charset=utf-8" });
      res.end("<h1>500 - Помилка сервера</h1>");
      return;
    }

    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log(`Сервер запрацював: http://localhost:${PORT}`);
});