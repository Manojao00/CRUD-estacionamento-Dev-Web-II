/**
 * Modelo Veiculo
 * Responsável por todas as operações CRUD na tabela 'veiculo'
 * Implementa padrão MVC - camada de acesso a dados
 */

const { pool } = require('../config/database');

class Veiculo {
    /**
     * Cria um novo veículo no banco de dados
     * @param {Object} veiculo - Dados do veículo
     * @returns {Promise<Object>} Veículo criado com ID
     */
    static async createVeiculo(veiculo) {
        const { codigo_modelo, nome_modelo, codigo_marca, nome_marca, valor_aluguel } = veiculo;

        const [result] = await pool.execute(
            'INSERT INTO veiculo (codigo_modelo, nome_modelo, codigo_marca, nome_marca, valor_aluguel) VALUES (?, ?, ?, ?, ?)',
            [codigo_modelo, nome_modelo, codigo_marca, nome_marca, valor_aluguel]
        );

        return {
            codigo_modelo,
            nome_modelo,
            codigo_marca,
            nome_marca,
            valor_aluguel
        };
    }

    /**
     * Retorna todos os veículos cadastrados
     * @returns {Promise<Array>} Lista de veículos
     */
    static async getAllVeiculos() {
        const [rows] = await pool.execute(
            'SELECT * FROM veiculo ORDER BY codigo_modelo ASC'
        );
        return rows;
    }

    /**
     * Busca um veículo pelo código do modelo (ID)
     * @param {number} codigo_modelo - Código do modelo
     * @returns {Promise<Object|null>} Veículo encontrado ou null
     */
    static async getVeiculoById(codigo_modelo) {
        const [rows] = await pool.execute(
            'SELECT * FROM veiculo WHERE codigo_modelo = ?',
            [codigo_modelo]
        );
        return rows.length > 0 ? rows[0] : null;
    }

    /**
     * Atualiza um veículo existente
     * @param {number} codigo_modelo - Código do modelo
     * @param {Object} veiculo - Novos dados do veículo
     * @returns {Promise<Object>} Resultado da atualização
     */
    static async updateVeiculo(codigo_modelo, veiculo) {
        const { nome_modelo, codigo_marca, nome_marca, valor_aluguel } = veiculo;

        const [result] = await pool.execute(
            'UPDATE veiculo SET nome_modelo = ?, codigo_marca = ?, nome_marca = ?, valor_aluguel = ? WHERE codigo_modelo = ?',
            [nome_modelo, codigo_marca, nome_marca, valor_aluguel, codigo_modelo]
        );

        return {
            affectedRows: result.affectedRows,
            codigo_modelo,
            ...veiculo
        };
    }

    /**
     * Remove um veículo pelo código do modelo
     * @param {number} codigo_modelo - Código do modelo
     * @returns {Promise<Object>} Resultado da exclusão
     */
    static async deleteVeiculo(codigo_modelo) {
        const [result] = await pool.execute(
            'DELETE FROM veiculo WHERE codigo_modelo = ?',
            [codigo_modelo]
        );
        return { affectedRows: result.affectedRows };
    }

    // ==================== OPERAÇÕES ESPECÍFICAS DO REQUISITO ====================

    /**
     * Atualiza valor_aluguel para 99.99 onde nome_marca = 'Fiat'
     * Requisito: UPDATE 1
     * @returns {Promise<Object>} Resultado da atualização
     */
    static async updateFiatVeiculos() {
        const [result] = await pool.execute(
            "UPDATE veiculo SET valor_aluguel = 99.99 WHERE nome_marca = 'Fiat'"
        );
        return {
            affectedRows: result.affectedRows,
            message: 'Veículos Fiat atualizados com sucesso'
        };
    }

    /**
     * Atualiza veículo com código 6
     * Requisito: UPDATE 2
     * - nome_modelo = 'Molina'
     * - codigo_marca = 20
     * - valor_aluguel = 179.90
     * @returns {Promise<Object>} Resultado da atualização
     */
    static async updateVeiculoSeis() {
        const [result] = await pool.execute(
            `UPDATE veiculo
             SET nome_modelo = 'Molina',
                 codigo_marca = 20,
                 valor_aluguel = 179.90
             WHERE codigo_modelo = 6`
        );
        return {
            affectedRows: result.affectedRows,
            message: 'Veículo código 6 atualizado com sucesso'
        };
    }

    /**
     * Remove registros onde codigo_marca >= 22
     * Requisito: DELETE 1
     * @returns {Promise<Object>} Resultado da exclusão
     */
    static async deleteByMarcaMaiorIgual22() {
        const [result] = await pool.execute(
            'DELETE FROM veiculo WHERE codigo_marca >= 22'
        );
        return {
            affectedRows: result.affectedRows,
            message: 'Veículos com código marca >= 22 removidos com sucesso'
        };
    }

    /**
     * Remove registro onde codigo_modelo = 10
     * Requisito: DELETE 2
     * @returns {Promise<Object>} Resultado da exclusão
     */
    static async deleteByModelo10() {
        const [result] = await pool.execute(
            'DELETE FROM veiculo WHERE codigo_modelo = 10'
        );
        return {
            affectedRows: result.affectedRows,
            message: 'Veículo código modelo 10 removido com sucesso'
        };
    }

    /**
     * Remove registros onde valor_aluguel BETWEEN 90.30 AND 99.99
     * Requisito: DELETE 3
     * @returns {Promise<Object>} Resultado da exclusão
     */
    static async deleteByFaixaPreco() {
        const [result] = await pool.execute(
            'DELETE FROM veiculo WHERE valor_aluguel BETWEEN 90.30 AND 99.99'
        );
        return {
            affectedRows: result.affectedRows,
            message: 'Veículos na faixa de preço 90.30-99.99 removidos com sucesso'
        };
    }
}

module.exports = Veiculo;
