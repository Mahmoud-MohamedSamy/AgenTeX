// Serves the help widget test page at http://localhost:8787/ (the widget does not work when the page is opened as a file).
// Run: node serve.js   then open http://localhost:8787/   Stop with Ctrl+C.
const http = require('http'), fs = require('fs'), path = require('path');
http.createServer((q, s) => { s.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); s.end(fs.readFileSync(path.join(__dirname, 'index.html'))); })
  .listen(8787, () => console.log('Help widget test page: http://localhost:8787/'));
