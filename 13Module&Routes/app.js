const http = require('http');
const handleRoutes = require('./routes/index');

const server = http.createServer((req, res) => {
    handleRoutes(req, res);
});

server.listen(3000, () => {
    console.log('Server is running on port 3000');
});