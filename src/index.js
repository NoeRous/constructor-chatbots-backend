const express = require('express');
require('dotenv').config();
const app = express();
const routes = require('./routes/index.js')

// inicializamos express 

const PORT = process.env.PORT || 3000;

//middleware
app.use(express.json())

//rutas 
app.get("/saludo",function(req,res){

    console.log(req.ip);
    res.json("hola mundo");
});

app.use("/api",routes)

app.listen(3000,function(){
    console.log("servidor corriendo en el puerto: "+PORT);
})