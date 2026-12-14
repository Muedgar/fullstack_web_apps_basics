const http = require('http');
const { createRouter } = require('./1.matcher');
const { Todo } = require('./model');

const todos = [];

const router = createRouter();

router.get('/', (req, res) => {
    console.log('reached here...')
    res.writeHead(200, {
        'Content-Type': 'application/json; charset=utf-8'
    })

    res.end(JSON.stringify({
        message: 'API is ready ...'
    }))
})

const PORT = 3003;

const handleRequest = (req, res) => {
    const formattedUrl = new URL(req.url, 'http://127.0.0.1');
    const match = router.match(req.method, formattedUrl.pathname);

    if (match.type == 'match') {
        match.handler(req, res);
    } else if (match.type == 'method-not-allowed') {
        res.end({
            message: 'Method not allowed'
        })
    } else if (match.type == 'not-found') {
        res.end({
            message: 'Route not found'
        })
    }
} 

const server = http.createServer(handleRequest);

server.listen(PORT, '127.0.0.1', () => {
    console.log('Server up and running...');
    console.log('Listening on port: ', PORT);
});