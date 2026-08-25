// const http = require('http');
// const server = http.createServer((req, res) => {
//     console.log(req.url);
//     console.log(req.headers);
//     console.log(req.method );

//     if(req.url === '/') {
//         res.write("<h1>Home Page</h1>");
//     } else if(req.url === '/about') {
//         res.write("<h1>About Page</h1>");
//     } else {
//         res.write("<h1>404 Not Found</h1>");
//     }
//     res.end();
// });

// server.listen(3000, () => {
//     console.log('Server is running on port 3000');
// });

const {log}=require('console');
const http = require("http");

const server = http.createServer((req, res) => {

    console.log("========== REQUEST DETAILS ==========");

    // Request URL
    console.log("URL:", req.url);

    // HTTP Method
    console.log("Method:", req.method);

    // HTTP Version
    console.log("HTTP Version:", req.httpVersion);

    // Headers
    console.log("Headers:", req.headers);

    // Raw Headers
    console.log("Raw Headers:", req.rawHeaders);


    // HOME PAGE
    if (req.url === "/") {

        res.writeHead(200, {
            "Content-Type": "text/html"
        });

        res.write("<h1>Home Page</h1>");

    }

    // ABOUT PAGE
    else if (req.url === "/about") {

        res.writeHead(200, {
            "Content-Type": "text/html"
        });

        res.write("<h1>About Page</h1>");

    }

    // 404 PAGE
    else {

        res.writeHead(404, {
            "Content-Type": "text/html"
        });

        res.write("<h1>404 - Not Found</h1>");

    }

    res.end();
});


server.listen(3000, () => {
    console.log("Server is running on port 3000");
});