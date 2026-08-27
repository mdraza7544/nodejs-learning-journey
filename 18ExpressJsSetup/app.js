const express = require('express')

const app =express();

app.get("",(req,res)=>{
    res.send("<h1>Basic node js example</h1>");
});
app.get("/about",(req,res)=>{
    res.send("<h1>This is about page</h1>");
});

app.listen(3000);