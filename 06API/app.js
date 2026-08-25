const http = require('http');

// User data
const users = [
    {
        name: 'John Doe',
        age: 30,
        email: 'john.doe@example.com'
    },
    {
        name: 'Jane Doe',
        age: 25,
        email: 'jane.doe@example.com'
    },
    {
        name: 'Bob Smith',
        age: 40,
        email: 'bob.smith@example.com'
    }
];

// Create server
const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.write(JSON.stringify(users));
    res.end();
});

// Start server on port 5000
server.listen(5000, () => {
    console.log('Server is running on port 5000');
});