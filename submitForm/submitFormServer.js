





// this below code works completely fine, but now we want to get html through html file - so using above method. 
/*
const http = require("http");
http
  .createServer((req, res) => {
    res.writeHead(200, { "content-type": "text/html" });
    console.log(req.url);
    if (req.url === "/") {
      res.write(
        `<form action="/submit" method="post">
        <input type="text" placeholder="enter name" name="name" />
        <input type="text" placeholder="enter email" name="email" />
        <button type="submit">submit</button>
      </form>`,
      );
    } else if (req.url === "/submit") {
      res.write(`<h1>Data Submitted</h1>`);
    }
    res.end();
  })
  .listen(4000);
*/