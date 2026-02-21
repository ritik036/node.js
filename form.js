/*const http = require("http");

http
  .createServer((req, res) => {
    // res.write(`<h1>hello</h1>`)
    // res.setHeader("Content-Type", "text/html");
    if(req.url == "/"){
        res.writeHead(200, { "content-type": "text/html" });
        res.write(
          `<form action="/submit" method="post">
                <input type="text" placeholder='enter name' name='name'>
                <input type="email" placeholder='enter email' name='email'>
                <button>submit</button>
            </form>`,
        );
    }
    if(req.url == "/submit"){
        res.write(`<h1>data submitted</h1>`);
    }

    res.end();
  })
  .listen(3100);
*/

const http = require("http");
const fs = require("fs");

http
  .createServer((req, res) => {
    fs.readFile("form.html", "utf-8", (err, data) => {
      if (err) {
        res.writeHead(500, { "content-type": "text/plain" });
        res.write("internal server error");
        res.end();
        return;
      }
      res.write(`<h1>form page</h1>`);
      res.writeHead(200, { "content-type": "text/html" });
      res.write(data);
      res.end();
    
    });
  })
  .listen(3700);
