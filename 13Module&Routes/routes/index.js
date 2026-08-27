const serveFile = require('../utils/serveFile');

const routes = {
    '/': { file: '../frontend/index.html', type: 'text/html' },
    '/login.html': { file: '../frontend/login.html', type: 'text/html' },
    '/register.html': { file: '../frontend/register.html', type: 'text/html' },
    '/style.css': { file: '../frontend/style.css', type: 'text/css' },
};

function handleRoutes(req, res) {
    const route = routes[req.url];

    if (route) {
        serveFile(res, route.file, route.type);
    } else {
        res.writeHead(404, { 'content-type': 'text/html' });
        res.write("<h1>404 Not Found</h1>");
        res.end();
    }
}

module.exports = handleRoutes;