console.log("command line file");
const arg = process.argv;
console.log("-------", arg);

const port = arg[2];
const http = require("http");
http
  .createServer((req, res) => {
    res.write("hi this is dynamic port");
    res.end();
  })
  .listen(port);
