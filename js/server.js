require('dotenv').config();
const express = require('express');
const { connectToDatabase } = require('./db.js');
const routes = require('../routes.js');

// CRIA O SERVIDOR EXPRESS
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

connectToDatabase();

// USAR AS ROTAS DEFINIDAS EM routes.js
app.use('/', routes);

// INICIA O SERVIDOR NA PORTA DEFINIDA
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
