const http = require('http');
const { calculateTotal } = require('./pricing');

const port = process.env.PORT || 4000;

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');
  if (req.url === '/health') {
    return res.end(JSON.stringify({ status: 'healthy', service: 'backend' }));
  }
  res.statusCode = 404;
  res.end(JSON.stringify({ error: 'Not Found' }));
});

if (require.main === module) {
  server.listen(port, () => console.log('backend listening on ' + port));
}

module.exports = { server, calculateTotal };
