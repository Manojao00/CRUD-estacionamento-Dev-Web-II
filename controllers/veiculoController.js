/**
 * Veiculo Controller
 * Camada de controle - recebe requisições, chama o modelo e retorna respostas
 * Implementa padrão MVC com separação de responsabilidades
 */

const Veiculo = require('../models/veiculo');

class VeiculoController {
    /**
     * Cria um novo veículo
     * POST /veiculos
     */
    static async criarVeiculo(req, res, next) {
        try {
            const { codigo_modelo, nome_modelo, codigo_marca, nome_marca, valor_aluguel } = req.body;

            // Validação de campos obrigatórios
            if (!codigo_modelo || !nome_modelo || !codigo_marca || !nome_marca || valor_aluguel === undefined) {
                return res.status(400).json({
                    success: false,
                    message: 'Todos os campos são obrigatórios: codigo_modelo, nome_modelo, codigo_marca, nome_marca, valor_aluguel'
                });
            }

            const veiculo = await Veiculo.createVeiculo({
                codigo_modelo,
                nome_modelo,
                codigo_marca,
                nome_marca,
                valor_aluguel
            });

            res.status(201).json({
                success: true,
                message: 'Veículo criado com sucesso',
                data: veiculo
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * Lista todos os veículos
     * GET /veiculos
     */
    static async listarVeiculos(req, res, next) {
        try {
            const veiculos = await Veiculo.getAllVeiculos();

            res.status(200).json({
                success: true,
                count: veiculos.length,
                data: veiculos
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * Busca um veículo por ID
     * GET /veiculos/:id
     */
    static async buscarVeiculoPorId(req, res, next) {
        try {
            const { id } = req.params;
            const veiculo = await Veiculo.getVeiculoById(id);

            if (!veiculo) {
                return res.status(404).json({
                    success: false,
                    message: `Veículo com código ${id} não encontrado`
                });
            }

            res.status(200).json({
                success: true,
                data: veiculo
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * Atualiza um veículo
     * PUT /veiculos/:id
     */
    static async atualizarVeiculo(req, res, next) {
        try {
            const { id } = req.params;
            const { nome_modelo, codigo_marca, nome_marca, valor_aluguel } = req.body;

            // Verifica se o veículo existe
            const veiculoExistente = await Veiculo.getVeiculoById(id);
            if (!veiculoExistente) {
                return res.status(404).json({
                    success: false,
                    message: `Veículo com código ${id} não encontrado`
                });
            }

            const resultado = await Veiculo.updateVeiculo(id, {
                nome_modelo,
                codigo_marca,
                nome_marca,
                valor_aluguel
            });

            res.status(200).json({
                success: true,
                message: 'Veículo atualizado com sucesso',
                data: resultado
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * Remove um veículo
     * DELETE /veiculos/:id
     */
    static async removerVeiculo(req, res, next) {
        try {
            const { id } = req.params;

            // Verifica se o veículo existe
            const veiculoExistente = await Veiculo.getVeiculoById(id);
            if (!veiculoExistente) {
                return res.status(404).json({
                    success: false,
                    message: `Veículo com código ${id} não encontrado`
                });
            }

            const resultado = await Veiculo.deleteVeiculo(id);

            res.status(200).json({
                success: true,
                message: 'Veículo removido com sucesso',
                data: resultado
            });
        } catch (error) {
            next(error);
        }
    }

    // ==================== ENDPOINTS ESPECÍFICOS DO REQUISITO ====================

    /**
     * Atualiza valor_aluguel para 99.99 onde nome_marca = 'Fiat'
     * PUT /veiculos/update/fiat
     */
    static async atualizarVeiculosFiat(req, res, next) {
        try {
            const resultado = await Veiculo.updateFiatVeiculos();

            res.status(200).json({
                success: true,
                message: resultado.message,
                affectedRows: resultado.affectedRows
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * Atualiza veículo com código 6
     * PUT /veiculos/update/6
     */
    static async atualizarVeiculoSeis(req, res, next) {
        try {
            const resultado = await Veiculo.updateVeiculoSeis();

            res.status(200).json({
                success: true,
                message: resultado.message,
                affectedRows: resultado.affectedRows
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * Remove registros onde codigo_marca >= 22
     * DELETE /veiculos/delete/marca
     */
    static async removerPorMarca(req, res, next) {
        try {
            const resultado = await Veiculo.deleteByMarcaMaiorIgual22();

            res.status(200).json({
                success: true,
                message: resultado.message,
                affectedRows: resultado.affectedRows
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * Remove registro onde codigo_modelo = 10
     * DELETE /veiculos/delete/modelo/10
     */
    static async removerPorModelo10(req, res, next) {
        try {
            const resultado = await Veiculo.deleteByModelo10();

            res.status(200).json({
                success: true,
                message: resultado.message,
                affectedRows: resultado.affectedRows
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * Remove registros na faixa de preço 90.30-99.99
     * DELETE /veiculos/delete/faixa-preco
     */
    static async removerPorFaixaPreco(req, res, next) {
        try {
            const resultado = await Veiculo.deleteByFaixaPreco();

            res.status(200).json({
                success: true,
                message: resultado.message,
                affectedRows: resultado.affectedRows
            });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = VeiculoController;
