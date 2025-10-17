// 1. importam biblioteca express
const express = require("express");

const app = express();
const PORT = 8000;

app.use(express.static(__dirname + "/public"));

app.get("/", (req, res)=>{
    res.send("Hello from express");
});

app.get("/server/ping", (req,res)=>{
    res.send("PONG");
})
// 2. setam portul 
app.listen(8000, ()=>console.log(`Server is running on port ${PORT}...`));

