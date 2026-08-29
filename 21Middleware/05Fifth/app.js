import express from "express";
import path from "path";
import morgan from "morgan";

const app = express();

// Built-in middleware used to get request body
app.use(express.urlencoded({ extended: false }));

// Serve static files from public folder
app.use(express.static("public"));

// Morgan external middleware for logging user detils
app.use(morgan("dev"));

app.get("/", (req, res) => {
  const filepath = path.resolve("frontend/index.html");
  setTimeout(()=>{
    res.sendFile(filepath);
  },1000)
});

app.get("/login", (req, res) => {
  res.send(`
    <form action="/submit" method="POST">
      <input type="text" name="name" placeholder="Name">
      <input type="email" name="email" placeholder="Email">
      <input type="password" name="password" placeholder="Password">
      <input type="number" name="age" placeholder="Age">

      <button type="submit">Submit</button>
    </form>
  `);
});

app.post("/submit", (req, res) => {
  console.log("Login details are :-", req.body);

  res.send("Form submitted successfully!");
});

app.listen(3000, () => {
  console.log("App listening on port 3000!");
});