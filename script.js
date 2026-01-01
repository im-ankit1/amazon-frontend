const express = require('express');
const app = express();

app.get('/pro' , function(req , res){
  res.send('ankit is hero');
})

app.liste(3000);