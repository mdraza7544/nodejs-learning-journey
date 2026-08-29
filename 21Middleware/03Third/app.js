import express from "express";

const app = express();

function checkURLRouteMiddleware(req, res, next) {
  const age = Number(req.query.age);

  if (!age || age < 18) {
    return res.status(403).send("Access denied! You must be 18 or older.");
  }

  next();
}

// app.use(ipChecker);

app.get("/", checkURLRouteMiddleware,(req, res) => {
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
  console.log("App listening on port 3000!");
});
