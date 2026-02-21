const http = require("http");
const port = 3369;
http
  .createServer((req, res) => {
    res.write(`<h1>this is server port ${port}</h1>`);
    res.write("<div>HEllo</div>");
    res.end("hello this is serverPort number 3369");
  })
  .listen(port, () => console.log(`Server running on port ${port}`));

http
  .createServer((req, res) => {
    res.write("hi 5500000 server");
    res.end();
  })
  .listen(5500, () => console.log("extra server running on another port."));
