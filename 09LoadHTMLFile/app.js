const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {

    if (req.url === '/') {
        fs.readFile("./frontend/index.html", 'utf-8', (err, data) => {
            if (err) {
                res.writeHead(404, { 'content-type': 'text/html' });
                res.write("<h1>404 Not Found</h1>");
                res.end();
                return;
            }
            res.writeHead(200, { 'content-type': 'text/html' });
            res.write(data);
            res.end();
        });
    }

    else if (req.url === '/login.html') {
        fs.readFile("./frontend/login.html", 'utf-8', (err, data) => {
            if (err) {
                res.writeHead(404, { 'content-type': 'text/html' });
                res.write("<h1>404 Not Found</h1>");
                res.end();
                return;
            }
            res.writeHead(200, { 'content-type': 'text/html' });
            res.write(data);
            res.end();
        });
    }

    else if (req.url === '/register.html') {
        fs.readFile("./frontend/register.html", 'utf-8', (err, data) => {
            if (err) {
                res.writeHead(404, { 'content-type': 'text/html' });
                res.write("<h1>404 Not Found</h1>");
                res.end();
                return;
            }
            res.writeHead(200, { 'content-type': 'text/html' });
            res.write(data);
            res.end();
        });
    }

    else if (req.url === '/style.css') {
        fs.readFile("./frontend/style.css", 'utf-8', (err, data) => {
            if (err) {
                res.writeHead(404, { 'content-type': 'text/html' });
                res.write("<h1>404 Not Found</h1>");
                res.end();
                return;
            }
            res.writeHead(200, { 'content-type': 'text/css' });
            res.write(data);
            res.end();
        });
    }

    else {
        res.writeHead(404, { 'content-type': 'text/html' });
        res.write("<h1>404 Not Found</h1>");
        res.end();
    }

});

server.listen(3000, () => {
    console.log('Server is running on port 3000');
});