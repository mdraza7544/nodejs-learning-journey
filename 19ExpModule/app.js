import express from 'express';
import homePage from './pages/home.js';
import aboutPage from './pages/about.js';
import servicePage, { contactPage } from './pages/services.js';

const app = express();

app.get("",(req,res)=>{
    res.send(homePage());
});

app.get("/about",(req,res)=>{
    res.send(aboutPage());
});

app.get("/services",(req,res)=>{
    res.send(servicePage());
});

app.get("/contact",(req,res)=>{
    res.send(contactPage());
});

app.listen(3000);