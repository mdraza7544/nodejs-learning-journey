const http = require("http");
const fs = require("fs");
const querystring = require("querystring");

const server = http.createServer((req, res) => {

  if (req.url === "/" && req.method === "GET") {
    fs.readFile("index.html", "utf-8", (err, data) => {
      if (err) {
        res.writeHead(500, { "content-type": "text/html" });
        res.end("<h1>Server Error</h1>");
        return;
      }
      res.writeHead(200, { "content-type": "text/html" });
      res.end(data);
    });
  }

  else if (req.url === "/submit" && req.method === "POST") {

    let user = [];
    req.on("data", (chunk) => {
      user.push(chunk);
    });

    req.on("end", () => {
      const parseData = Buffer.concat(user).toString();
      const formData = querystring.parse(parseData);
      console.log(formData);

      res.writeHead(200, { "content-type": "text/html" });
      res.write("<h1>Form Data Received:</h1>");
      for (const [key, value] of Object.entries(formData)) {
        res.write(`<p><strong>${key}:</strong> ${value}</p>`);
      }
      res.end();
    });
  }

  else {
    fs.readFile("404.html", "utf-8", (err, data) => {
      if (err) {
        res.writeHead(404, { "content-type": "text/html" });
        res.end("<h1>404 Page Not Found</h1>");
        return;
      }
      res.writeHead(404, { "content-type": "text/html" });
      res.end(data);
    });
  }
});

server.listen(3000, () => {
  console.log("Server is running on port number 3000");
});