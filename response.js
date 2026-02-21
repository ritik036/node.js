const http = require("http");
const age = 25;
const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "text/html");
  res.write(
    "<h2 style='color : red; width : 100%; height : 100%; background-color: black; font-size : 200px;'>hii this is NodeMon speaking</h2>",
  );
  res.write(
    `<html>
        <head>
            <title>this is my server page </title>
        </head>
        <body>
            <h1>this is server port 4800</h1>
            <h2>it is sending a HTML text file.</h2>
            <p>current age of author is : ${age} `+age+`</p>
            <h1>Date : ${new Date()} </h1>
        </body>
    </html>`,
  );

  res.end("hii here ");
});

server.listen(4800);
