const http = require("http");

const usersData = [
  {
    name: "Ritik Jatav",
    age: 24,
    email: "ritik.jatav@example.com",
  },
  {
    name: "Ananya Sharma",
    age: 22,
    email: "ananya.sharma@example.com",
  },
  {
    name: "Vikram Singh",
    age: 28,
    email: "vikram.singh@example.com",
  },
  {
    name: "Priya Kapoor",
    age: 26,
    email: "priya.kapoor@example.com",
  },
  {
    name: "Arjun Mehta",
    age: 30,
    email: "arjun.mehta@example.com",
  },
];

http
  .createServer((req, res) => {
    res.setHeader("Content-Type", "application/json");
    res.write(JSON.stringify(usersData));
    res.end();
  })
  .listen(6100);
 