/**
 * Servidor principal da API Estacionamento
 * Configura o Express, rotas e middleware
 */

const express = require('express');
require('dotenv').config();

const { testConnection } = require('./config/database');
const veiculoRoutes = require('./routes/veiculoRoutes');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para parsing de JSON
app.use(express.json());

// Middleware para logging de requisições
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});

// ==================== ROTAS ====================

// Rota raiz
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'API Estacionamento - Sistema de Gerenciamento de Veículos',
        version: '1.0.0',
        endpoints: {
            veiculos: {
                criar: 'POST /veiculos',
                listar: 'GET /veiculos',
                buscar: 'GET /veiculos/:id',
                atualizar: 'PUT /veiculos/:id',
                remover: 'DELETE /veiculos/:id',
                atualizarFiat: 'PUT /veiculos/update/fiat',
                atualizarCodigo6: 'PUT /veiculos/update/6',
                removerPorMarca: 'DELETE /veiculos/delete/marca',
                removerPorModelo10: 'DELETE /veiculos/delete/modelo/10',
                removerPorFaixaPreco: 'DELETE /veiculos/delete/faixa-preco'
            }
        }
    });
});

// Rotas de veículos
app.use('/veiculos', veiculoRoutes);

// ==================== MIDDLEWARE DE ERRO ====================

// Rota não encontrada
app.use(notFound);

// Tratamento de erros global
app.use(errorHandler);

// ==================== INICIALIZAÇÃO ====================

// Testa conexão com banco antes de iniciar servidor
testConnection();

// Inicia servidor
app.listen(PORT, () => {
    console.log(`\n🚀 Servidor rodando na porta ${PORT}`);
    console.log(`📖 Documentação: http://localhost:${PORT}/`);
    console.log(`🚗 API Veículos: http://localhost:${PORT}/veiculos\n`);
});

module.exports = app;
