require('dotenv').config();
const mongoose = require('mongoose');

// CONECTA NO BANCO DE DADOS (MONGODB)
async function connectToDatabase() {
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Conectado ao MongoDB');
    } catch(error){
        console.error('Erro ao conectar ao MongoDB: ', error);
    }
}

// EXPORTA A FUNÇÃO PARA OUTROS MÓDULOS USAREM
module.exports = { connectToDatabase };

