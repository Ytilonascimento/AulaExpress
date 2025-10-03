// Importa modulo Express
const express = require("express");

// Criar uma instancia do express, que representa o aplicativo web
const app = express();

//Define o número da porta onde o servidor vai escutar requisições
const PORT = 8081;

//Inicia o servidor , que fica "escutando" na porta definida
// Sempre A Última linha do Código
app.listen(PORT, ()=>{
    console.log(`Servidor rodando na porta ${PORT}`);
});