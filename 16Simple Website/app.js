const http = require("http");
const fs = require("fs");
const path = require("path");

const server = http.createServer((req, res) => {
  console.log("Request URL:", req.url);

  if (req.url === "/style.css") {
    fs.readFile("frontend/style.css", "utf-8", (err, data) => {
      if (err) {
        res.writeHead(404, { "content-type": "text/html" });
        res.end("<h1>CSS File Not Found</h1>");
        return;
      }
      res.writeHead(200, { "content-type": "text/css" });
      res.end(data);
    });
    return;
  }

  if (req.url === "/script.js") {
    fs.readFile("frontend/script.js", "utf-8", (err, data) => {
      if (err) {
        res.writeHead(404, { "content-type": "text/html" });
        res.end("<h1>JS File Not Found</h1>");
        return;
      }
      res.writeHead(200, { "content-type": "application/javascript" });
      res.end(data);
    });
    return;
  }

  let collectHeaderData;
  try {
    collectHeaderData = fs.readFileSync("frontend/header.html", "utf-8");
  } catch (err) {
    res.writeHead(500, { "content-type": "text/html" });
    res.end("<h1>Internal Server Error: header not found</h1>");
    return;
  }

  let urlPath = req.url.replace(/\.html$/, "");

  let file;
  let activePage;
  if (urlPath === "/" || urlPath === "/index") {
    file = "/index";
    activePage = "index";
  } else if (urlPath === "/about") {
    file = "/about";
    activePage = "about";
  } else if (urlPath === "/contact") {
    file = "/contact";
    activePage = "contact";
  } else {
    res.writeHead(404, { "content-type": "text/html" });
    res.end("<h1>404 — Page Not Found</h1>");
    return;
  }

  let header = collectHeaderData.replace(/ class="active"/g, "");
  header = header.replace(
    new RegExp(`href="${activePage}.html">`),
    `href="${activePage}.html" class="active">`,
  );

  fs.readFile("frontend" + file + ".html", "utf-8", (err, data) => {
    if (err) {
      res.writeHead(500, { "content-type": "text/html" });
      res.end("<h1>Internal Server Error</h1>");
      return;
    }
    const html = data.replace("<body>", "<body>\n" + header);
    res.writeHead(200, { "content-type": "text/html" });
    res.end(html);
  });
});

server.listen(3000, () => {
  console.log("Server is running on port number 3000.");
});
