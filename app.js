const express = require("express");

const app = express();

app.use("/home", (req, res) => {
  res.send(" Welcome to my homepage  ");
});

app.use("/about", (req, res) => {
  res.send(" Know more about me clock in button ");
});
app.use((req, res) => {
  res.send(" HEY WElcome ,Your Good Name is   ");
});
app.listen(3000, () => {
  console.log("Server runing in my port 3000");
});
