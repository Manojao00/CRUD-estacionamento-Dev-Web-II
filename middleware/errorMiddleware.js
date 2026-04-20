/**
 * Middleware de tratamento de erros global
 * Captura erros e retorna resposta JSON padronizada
 */

/**
 * Middleware para tratamento de erros 404 (rota não encontrada)
 */
const notFound = (req, res, next) => {
    const error = new Error(`Rota não encontrada - ${req.originalUrl}`);
    res.status(404);
    next(error);
};

/**
 * Middleware para tratamento de erros gerais
 * Retorna JSON com detalhes do erro
 */
const errorHandler = (err, req, res, next) => {
    // Define status code
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

    // Verifica se é erro de banco de dados MySQL
    let message = err.message;
    let errorDetails = {};

    if (err.code) {
        // Erros específicos do MySQL
        switch (err.code) {
            case 'ER_DUP_ENTRY':
                message = 'Registro duplicado. Código do modelo já existe.';
                errorDetails = { field: err.sqlMessage };
                break;
            case 'ER_NO_REFERENCED_ROW':
            case 'ER_NO_REFERENCED_ROW_2':
                message = 'Referência inválida. Verifique os dados informados.';
                break;
            case 'ER_BAD_FIELD_ERROR':
                message = 'Campo inválido na consulta.';
                break;
            case 'ECONNREFUSED':
                message = 'Não foi possível conectar ao banco de dados.';
                break;
            default:
                message = err.message;
        }
    }

    res.status(statusCode).json({
        success: false,
        message: message,
        ...(process.env.NODE_ENV === 'development' && {
            stack: err.stack,
            errorDetails: errorDetails
        })
    });
};

module.exports = { notFound, errorHandler };
