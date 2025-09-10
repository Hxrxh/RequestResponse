const http = require("http");
// When url = /home , return response as 'Welcome home'
// When url = /about, return response as 'Welcome to About Us'
// When url =/node, return response as 'Welcome to my Node Js project'
// When url is anything else expect '/home,/about,/node' return 'Page Not Found' .
const server = http.createServer((req, res) => {
  console.log("Server created");
  res.setHeader("Content-Type", "text/html");
  if (req.url == "/home") {
    res.statusCode = 200;
    res.end("<h1>Welcome Home </h1>");
  } else if (req.url == "/about") {
    res.statusCode = 200;
    res.end("<h1>Welcome to about us</h1>");
  } else if (req.url == "/node") {
    res.statusCode = 200;
    res.end("<h1>Welcome to my node js project </h1>");
  } else {
    res.statusCode = 404;
    res.end("<h1>Page not found<h1>");
  }
});
let port = 3000;
server.listen(port, () => {
  console.log("server is running");
});
