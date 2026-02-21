const http = require("http");
http
  .createServer((req, res) => {
    console.log(req.method);
    if (req.url == "/") {
      res.write("<h1>Main Home Page</h1>");
    } else if (req.url == "/login") {
      res.write("<h1>login page</h1>");
    } else {
      res.write("<h1>other page</h1>");
    }

    // res.write(JSON.stringify(req));
    res.end();
  })
  .listen(5500);
