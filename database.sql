-- =====================================================
-- SCRIPT SQL - SISTEMA ESTACIONAMENTO
-- Banco de Dados: estacionamento
-- Tabela: veiculo
-- =====================================================

-- -----------------------------------------------------
-- 1. CRIAR BANCO DE DADOS
-- -----------------------------------------------------
CREATE DATABASE IF NOT EXISTS estacionamento
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE estacionamento;

-- -----------------------------------------------------
-- 2. CRIAR TABELA INICIAL (Carros)
-- -----------------------------------------------------
-- Tabela inicial conforme requisito, depois será alterada
CREATE TABLE IF NOT EXISTS Carros (
    codigo_modelo INT PRIMARY KEY,
    nome_modelo CHAR(100),
    codigo_marca CHAR(50),
    endereco_cliente CHAR(200),
    valor_aluguel FLOAT
);

-- -----------------------------------------------------
-- 3. ALTERAÇÕES NA ESTRUTURA
-- -----------------------------------------------------

-- 3.1 Renomear tabela: Carros → veiculo
RENAME TABLE Carros TO veiculo;

-- 3.2 Alterar tipo: codigo_marca CHAR → INT
-- MySQL requer recriação da coluna para alterar tipo
ALTER TABLE veiculo MODIFY COLUMN codigo_marca INT;

-- 3.3 Adicionar campo: nome_marca (CHAR)
ALTER TABLE veiculo ADD COLUMN nome_marca CHAR(100);

-- 3.4 Remover campo: endereco_cliente
ALTER TABLE veiculo DROP COLUMN endereco_cliente;

-- -----------------------------------------------------
-- 4. ESTRUTURA FINAL DA TABELA
-- -----------------------------------------------------
-- codigo_modelo (INT, PRIMARY KEY)
-- nome_modelo (CHAR)
-- codigo_marca (INT) - alterado de CHAR para INT
-- nome_marca (CHAR) - campo adicionado
-- valor_aluguel (FLOAT)

-- -----------------------------------------------------
-- 5. OPERAÇÕES DE DADOS (EXEMPLOS)
-- -----------------------------------------------------

-- Inserir dados de exemplo
-- INSERT INTO veiculo (codigo_modelo, nome_modelo, codigo_marca, nome_marca, valor_aluguel)
-- VALUES
--     (1, 'Uno', 1, 'Fiat', 150.00),
--     (2, 'Palio', 1, 'Fiat', 160.00),
--     (3, 'Gol', 2, 'Volkswagen', 140.00),
--     (4, 'Onix', 3, 'Chevrolet', 180.00),
--     (5, 'Ka', 4, 'Ford', 155.00),
--     (6, 'Civic', 5, 'Honda', 200.00),
--     (7, 'Corolla', 6, 'Toyota', 210.00),
--     (8, 'Sandero', 7, 'Renault', 145.00),
--     (9, 'HB20', 8, 'Hyundai', 170.00),
--     (10, 'Kwid', 7, 'Renault', 130.00),
--     (20, 'Modelo Teste', 22, 'Marca 22', 95.50),
--     (21, 'Outro Modelo', 25, 'Marca Alta', 98.00);

-- -----------------------------------------------------
-- 6. OPERAÇÕES UPDATE (CONFORME REQUISITO)
-- -----------------------------------------------------

-- UPDATE 1: Atualizar valor_aluguel para 99.99 onde nome_marca = 'Fiat'
-- UPDATE veiculo SET valor_aluguel = 99.99 WHERE nome_marca = 'Fiat';

-- UPDATE 2: Para codigo_modelo = 6:
--   - nome_modelo = 'Molina'
--   - codigo_marca = 20
--   - valor_aluguel = 179.90
-- UPDATE veiculo
-- SET nome_modelo = 'Molina',
--     codigo_marca = 20,
--     valor_aluguel = 179.90
-- WHERE codigo_modelo = 6;

-- -----------------------------------------------------
-- 7. OPERAÇÕES DELETE (CONFORME REQUISITO)
-- -----------------------------------------------------

-- DELETE 1: Remover registros onde codigo_marca >= 22
-- DELETE FROM veiculo WHERE codigo_marca >= 22;

-- DELETE 2: Remover registro onde codigo_modelo = 10
-- DELETE FROM veiculo WHERE codigo_modelo = 10;

-- DELETE 3: Remover registros onde valor_aluguel BETWEEN 90.30 AND 99.99
-- DELETE FROM veiculo WHERE valor_aluguel BETWEEN 90.30 AND 99.99;

-- -----------------------------------------------------
-- 8. COMANDOS ÚTEIS PARA VERIFICAÇÃO
-- -----------------------------------------------------

-- Ver estrutura da tabela
-- DESCRIBE veiculo;
-- OU
-- SHOW COLUMNS FROM veiculo;

-- Ver todos os registros
-- SELECT * FROM veiculo;

-- Ver registros por marca
-- SELECT * FROM veiculo WHERE nome_marca = 'Fiat';

-- Ver registro código 6
-- SELECT * FROM veiculo WHERE codigo_modelo = 6;
