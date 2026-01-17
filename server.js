//just simple server with logs


const http = require("http");
const fs = require("fs");

function Logs(url, PortNumber) {
  fs.appendFile(
    "./logs/logs.txt",
    `${new Date().toLocaleString()} : ${url} and PortNumber is ${PortNumber}\n`,
    (err) => {
      if (err) {
        console.log(err);
      }
    },
  );
}

const server = http.createServer((request, response) => {
  if (request.url === "/favicon.ico") {
    return response.end();
  } else if (request.method === "GET" && request.url === "/about") {
    Logs(request.url, 8000);
    response.writeHead(200);
    return response.end("This is About Page !!");
  } else if (request.method === "GET" && request.url === "/") {
    Logs(request.url, 8000);
    response.writeHead(200);
    return response.end("This is Home Page !!");
  } else if (request.method === "GET" && request.url === "/contact") {
    Logs(request.url, 8000);
    response.writeHead(200);
    return response.end("This is Contact Page !!");
  } else if (request.method === "GET" || request.url === "/logs") {
    fs.readFile("./logs/logs.txt", "utf-8", (err, data) => {
      if (err) {
        return response.end(JSON.stringify({ error: err }));
      }
      return response.end(JSON.stringify({ logs: data }));
    });
  } else {
    response.writeHead(404);
    return response.end(JSON.stringify({ error: "Route not found" }));
  }
});

server.listen(8000);
