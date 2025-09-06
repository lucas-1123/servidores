const express = require("express");
const app = express();
const PORT = 3000;

// SEMPRE A ULTIMA E OBRIGATORIA LINHA DO CODIGO
app.listen(PORT, ()=>{
    console.log(`servidor rodando em http://localhost:${PORT}`)
});