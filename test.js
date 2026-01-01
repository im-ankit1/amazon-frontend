const express = require('express');
const app = express();

app.use(express.json());
app.use(express.urlencoded({extended : true}));
app.set('views engine' , 'ejs');

app.get("/" , function(req , res){
    res.send('ankitttttttttttt');

})

app.get("/about" , function(req , res){
    res.render("index");
})

app.listen(3000);