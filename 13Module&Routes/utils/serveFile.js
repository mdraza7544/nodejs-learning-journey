const fs = require('fs');

function serveFile(res, filePath, contentType) {
    fs.readFile(filePath, 'utf-8', (err, data) => {
        if (err) {
            res.writeHead(404, { 'content-type': 'text/html' });
            res.write("<h1>404 Not Found</h1>");
            res.end();
            return;
        }
        res.writeHead(200, { 'content-type': contentType });
        res.write(data);
        res.end();
    });
}

module.exports = serveFile;