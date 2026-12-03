const express = require('express');

const server = express();
server.use(express.json())

// Query params = ?teste=1
// Route params = /users/1
// Request body = { "name": "Rodrigo", "email": "rodrigo@rocketseat.com" }


const users = ['Diego', 'Cláudio', 'Victor'];

// Listagem de todos os usuários
server.get('/users', (req, res) => {
  return res.json(users);
})

// Listagem de 1 usuário
server.get('/users/:index', (req, res) => {
  const { index } = req.params;

  return res.json(users[index]);
})

// Cadastrar usuário
server.post('/users', (req, res) => {
  const { name } = req.body;

  users.push(name);

  return res.json(users);
})

// Editar usuário
server.put('/users/:index', (req, res) => {
  const { index } = req.params;
  const { name } = req.body;

  users[index] = name;

  return res.json(users);
})

// Deletar usuário
server.delete('/users/:index', (req, res) => {
  const { index } = req.params;

  users.splice(index, 1);

  return res.send()
})

server.listen(3333);