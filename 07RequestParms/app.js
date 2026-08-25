
const http = require("http");
const arg = process.argv;
const server = http.createServer((req,res) =>{
    res.write("<h1>Welcome to Node.js Server</h1>");
    res.end();
})
server.listen(arg[2]);

 console.log("================================");
 console.log(arg[2]);
 console.log("Server is running on port " + arg[2]);
 

 