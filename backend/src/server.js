const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const routes = require('./routes');


const server = express();

//GET Buscar informação da api
//POST Criar algum tipo de registro, entidade na api
//PUT Para Editar
//Delete Para Excluir 

mongoose.connect('mongodb+srv://mongodb:mongodb@cluster0-8ukdg.mongodb.net/omnistack8?retryWrites=true&w=majority',{
    useNewUrlParser: true
});

server.use(cors());
server.use(express.json());
server.use(routes);

server.listen(3333);