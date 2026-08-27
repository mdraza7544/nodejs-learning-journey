import express from "express";

import homePage from "./pages/index.js";
import aboutPage from "./pages/about.js";
import contactPage from "./pages/contact.js";

const app = express();

app.get("/", homePage);
app.get("/about", aboutPage);
app.get("/contact", contactPage);

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});