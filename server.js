const express = require('express');

const app = express(); //server instance create karna 


app.get('/',(req,res)=>{
    res.send("hello maan")
})

app.get('/about',(req,res)=>{
    res.send("This is About Page")
})


app.get('/home',(req,res)=>{
    res.send("This is home")
})
app.listen(3000) //server start Karna
