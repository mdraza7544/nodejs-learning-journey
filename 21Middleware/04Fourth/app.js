import express from "express";
import path from "path";

const app = express();

// Built-in middleware used to get request body
app.use(express.urlencoded({ extended: false }));

// Serve static files from public folder
app.use(express.static("public"));

app.get("/", (req, res) => {
  const filepath = path.resolve("frontend/index.html");
  res.sendFile(filepath);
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
