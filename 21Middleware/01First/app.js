import express from "express";
const app = express();

// function checkRoute(req,res,next){
//     console.log(req.url+" page user accessed");
//     next();
// }
// app.use(checkRoute);

//! another way to use this
app.use((req, res, next) => {
  console.log(req.url + " page user accessed");
  next();
});

app.get("/", (req, res) => {
  res.send("Home Page");
});

app.get("/about", (req, res) => {
  res.send("About Page");
});

app.get("/contact", (req, res) => {
  res.send("Contact Page");
});

app.get("/services", (req, res) => {
  res.send("Services Page");
});

app.listen(3000, () => {
  console.log("Server is runnig in port 3000.");
});
