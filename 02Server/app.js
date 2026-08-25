// ! Now we create a server in node js
const http = require('http');
http.createServer((req,res)=>{
    res.writeHead(200, {'Content-Type': 'text/html'});
    res.write('<h1>Hello World</h1>');
    res.end("This is a server created by Md Ashif.");
}).listen(5000);

console.log('Server is running on port 5000');





//! Q Can we create two server in a single file 
//? Yes, we can create two servers in a single Node.js file
//? but we have to use different ports  

const server1 = http.createServer((req,res)=>{
    res.writeHead(200,{'content-type':'text/html'});
    res.write('<h1>Server 1</h1>');
    res.end("This is a server created by Md Ashif.");
});

server1.listen(3000,()=>{
    console.log('Server 1 is running on port 3000');
});

const server2 = http.createServer((req,res)=>{
    res.writeHead(200,{'content-type':'text/html'});
    res.write('<h1>Server 2</h1>');
    res.end("This is a server created by Md Ashif.");
}); 
server2.listen(4000,()=>{
    console.log('Server 2 is running on port 4000');
});