const http = require('http');
const fs = require('fs');
const querystring = require('querystring');

const server = http.createServer((req, res) => {

    if (req.url === '/' && req.method === 'GET') {
        fs.readFile('index.html', 'utf-8', (err, data) => {

            if (err) {
                res.writeHead(404, { 'Content-Type': 'text/html' });
                res.end("<h1>404 Not Found</h1>");
                return;
            }

            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(data);
        });
    }

    else if (req.url === '/submit' && req.method === 'POST') {
        let dataBody = [];

        req.on('data', chunk => {
            dataBody.push(chunk);
        });

        req.on('end', () => {
            const parseData = Buffer.concat(dataBody).toString();
            const formData = querystring.parse(parseData);

            console.log(formData);

            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.write('<h1>Form Data Received:</h1>');

            //? This is the first way recived form data.
            // for(const [key, value] of Object.entries(formData)){
            //     res.write(`<p><strong>${key}:</strong> ${value}</p>`);
                
            //     // ? This is the first way to write form data to a file, but it can lead to issues if multiple requests are made simultaneously
            //     // fs.appendFile('formData.txt', `${key}: ${value}\n`, err => {
            //     //     if (err) {
            //     //         console.error('Error writing to file:', err);
            //     //     }
            //     // });
            // }

            //? This is the second way to get data from a form.
            let dataString = "My username is " + formData.username + " and my password is " + formData.password + "\n";
            console.log(dataString);
            fs.writeFileSync(formData.username+".txt",dataString );
            console.log("File created");
            res.end();
        });
    }

    else {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end('<h1>Page Not Found</h1>');
    }

});

server.listen(3000, () => {
    console.log("Server is running on port 3000");
});