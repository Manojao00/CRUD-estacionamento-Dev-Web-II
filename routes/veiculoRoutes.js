/**
 * Rotas da API para gerenciamento de veículos
 * Define os endpoints REST e mapeia para os controllers
 */

const express = require('express');
const router = express.Router();
const VeiculoController = require('../controllers/veiculoController');

// ==================== ROTAS CRUD BÁSICAS ====================

/**
 * @route   POST /veiculos
 * @desc    Cria um novo veículo
 * @access  Public
 */
router.post('/', VeiculoController.criarVeiculo);

/**
 * @route   GET /veiculos
 * @desc    Lista todos os veículos
 * @access  Public
 */
router.get('/', VeiculoController.listarVeiculos);

/**
 * @route   GET /veiculos/:id
 * @desc    Busca um veículo por ID
 * @access  Public
 */
router.get('/:id', VeiculoController.buscarVeiculoPorId);

/**
 * @route   PUT /veiculos/:id
 * @desc    Atualiza um veículo existente
 * @access  Public
 */
router.put('/:id', VeiculoController.atualizarVeiculo);

/**
 * @route   DELETE /veiculos/:id
 * @desc    Remove um veículo
 * @access  Public
 */
router.delete('/:id', VeiculoController.removerVeiculo);

// ==================== ROTAS ESPECÍFICAS DO REQUISITO ====================

/**
 * @route   PUT /veiculos/update/fiat
 * @desc    Atualiza valor_aluguel para 99.99 onde nome_marca = 'Fiat'
 * @access  Public
 */
router.put('/update/fiat', VeiculoController.atualizarVeiculosFiat);

/**
 * @route   PUT /veiculos/update/6
 * @desc    Atualiza veículo código 6: nome_modelo='Molina', codigo_marca=20, valor_aluguel=179.90
 * @access  Public
 */
router.put('/update/6', VeiculoController.atualizarVeiculoSeis);

/**
 * @route   DELETE /veiculos/delete/marca
 * @desc    Remove registros onde codigo_marca >= 22
 * @access  Public
 */
router.delete('/delete/marca', VeiculoController.removerPorMarca);

/**
 * @route   DELETE /veiculos/delete/modelo/10
 * @desc    Remove registro onde codigo_modelo = 10
 * @access  Public
 */
router.delete('/delete/modelo/10', VeiculoController.removerPorModelo10);

/**
 * @route   DELETE /veiculos/delete/faixa-preco
 * @desc    Remove registros onde valor_aluguel BETWEEN 90.30 AND 99.99
 * @access  Public
 */
router.delete('/delete/faixa-preco', VeiculoController.removerPorFaixaPreco);

module.exports = router;
