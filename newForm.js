const http = require("http");
const fs = require("fs");
const { log } = require("console");
const queryString = require("querystring");

http
  .createServer((req, res) => {
    fs.readFile("form.html", "utf-8", (err, data) => {
      if (err) {
        res.writeHead(500, { "content-type": "text/plain" });
        res.write("internal server error");
        res.end();
        return;
      }
      if (req.url == "/") {
        res.writeHead(200, { "content-type": "text/html" });
        res.write(`<h1>form page</h1>`);
        res.write(data);
        res.end();
      }
      if (req.url == "/submit") {
        res.writeHead(200, { "content-type": "text/html" });
        let dataBody = [];
        let readableData;
        req.on("data", (chunk) => {
          dataBody.push(chunk);
        });
        req.on("end", () => {
          let rawData = Buffer.concat(dataBody).toString();
          readableData = queryString.parse(rawData);
          console.log("rawData", rawData);
          log(readableData);
          res.write(`<h1>${readableData.name}</h1>`);
          res.write("<h1>data submitted</h1>");
          res.end();
        });
      }
    });
  })
  .listen(3800);
