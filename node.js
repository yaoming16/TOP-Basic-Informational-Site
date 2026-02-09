const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
    res.writeHead(200, {'content-type' : 'text/html'});

    let fileDirection = null;
    if (req.url === '/') {
        fileDirection = './files/index.html';
    } else if (req.url === '/about') {
        fileDirection = './files/about.html';
    } else if (req.url === '/contact-me') {
        fileDirection = './files/contact-me.html'
    } else {
        fileDirection = './files/404.html'
    }

    fs.readFile(fileDirection, (err, data) => {
        if (err) {
            console.error(err);
            res.writeHead(404);
            res.end("404 Not Found")
        } else {
            res.end(data);
        }
    })
})

server.listen(8080, () => {
    console.log("Server is running...")
})

