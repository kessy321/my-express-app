const express = require("express");
const app = express();
app.use(express.static("public"));

const workingTime = require("./middleware");

// use middleware (VERY IMPORTANT)
app.use(workingTime);

// routes
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/home.html");
});

app.get("/services", (req, res) => {
  res.sendFile(__dirname + "/services.html");
});

app.get("/contact", (req, res) => {
  res.sendFile(__dirname + "/contact.html");
});

// start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});