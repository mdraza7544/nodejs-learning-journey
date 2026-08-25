const { log } = require("console");
const http = require("http");

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "text/html");
  // * By this way we can send full html page
  const name = "Md Ashif";
  res.write(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>My First Page</title>
        </head>
        <body>
            <h1>Hello World 👋</h1>
            <p>This is my first simple HTML page.</p>
            <p>My name is :- ${name}</p>
        </body>
        </html>
        `);
  res.end();
});

server.listen(3000, () => {
  log("Server is running in port number 3000.");
});
