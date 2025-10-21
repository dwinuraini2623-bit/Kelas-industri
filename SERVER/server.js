const http = require('http');

const server =  http.createServer( (req, res) => {
    console.log('request made');
});

server.listen(3000, 'localhost', () => {
    //1000 itu nmnya port, localhost itu nama localhost nya.
    console.log('listening for request on part 3000')
});
