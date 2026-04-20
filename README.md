# Sistema de Gerenciamento de Veículos - Estacionamento

API RESTful completa para gerenciamento de veículos de um estacionamento, desenvolvida com Node.js, Express e MySQL.

## 📁 Estrutura do Projeto

```
project-root/
│
├── config/
│   └── database.js          # Configuração MySQL com pool de conexões
│
├── controllers/
│   └── veiculoController.js # Lógica de negócio e endpoints
│
├── models/
│   └── veiculo.js           # Modelo de dados e queries SQL
│
├── routes/
│   └── veiculoRoutes.js     # Definição das rotas REST
│
├── middleware/
│   └── errorMiddleware.js   # Tratamento global de erros
│
├── .env                     # Variáveis de ambiente
├── .env.example             # Exemplo de variáveis
├── package.json             # Dependências e scripts
├── index.js                 # Ponto de entrada
└── database.sql             # Script SQL do banco
```

## 🚀 Instalação

### 1. Instalar dependências

```bash
npm install
```

### 2. Configurar banco de dados

Execute o script `database.sql` no MySQL para criar:
- Banco `estacionamento`
- Tabela `veiculo` com todas as alterações necessárias

### 3. Configurar variáveis de ambiente

Copie `.env.example` para `.env` e configure:

```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=estacionamento
```

### 4. Iniciar servidor

```bash
# Desenvolvimento (com hot-reload)
npm run dev

# Produção
npm start
```

## 📚 Endpoints da API

### CRUD Básico

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| POST | `/veiculos` | Cria novo veículo |
| GET | `/veiculos` | Lista todos os veículos |
| GET | `/veiculos/:id` | Busca veículo por ID |
| PUT | `/veiculos/:id` | Atualiza veículo |
| DELETE | `/veiculos/:id` | Remove veículo |

### Endpoints Específicos (Requisitos)

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| PUT | `/veiculos/update/fiat` | Atualiza aluguel Fiat para 99.99 |
| PUT | `/veiculos/update/6` | Atualiza veículo código 6 |
| DELETE | `/veiculos/delete/marca` | Remove onde codigo_marca >= 22 |
| DELETE | `/veiculos/delete/modelo/10` | Remove onde codigo_modelo = 10 |
| DELETE | `/veiculos/delete/faixa-preco` | Remove onde valor entre 90.30-99.99 |

## 📦 Exemplos de Requisições

### Criar Veículo

```bash
curl -X POST http://localhost:3000/veiculos \
  -H "Content-Type: application/json" \
  -d '{
    "codigo_modelo": 1,
    "nome_modelo": "Uno",
    "codigo_marca": 1,
    "nome_marca": "Fiat",
    "valor_aluguel": 150.00
  }'
```

### Atualizar Veículos Fiat

```bash
curl -X PUT http://localhost:3000/veiculos/update/fiat
```

### Remover por Faixa de Preço

```bash
curl -X DELETE http://localhost:3000/veiculos/delete/faixa-preco
```

## 🗄️ Estrutura do Banco de Dados

**Tabela: `veiculo`**

| Campo | Tipo | Descrição |
|-------|------|-----------|
| codigo_modelo | INT (PK) | Código identificador |
| nome_modelo | CHAR | Nome do modelo |
| codigo_marca | INT | Código da marca |
| nome_marca | CHAR | Nome da marca |
| valor_aluguel | FLOAT | Valor do aluguel |

## 🔄 Alterações na Estrutura (Histórico)

1. ✅ Tabela renomeada: `Carros` → `veiculo`
2. ✅ Tipo alterado: `codigo_marca` (CHAR → INT)
3. ✅ Campo adicionado: `nome_marca` (CHAR)
4. ✅ Campo removido: `endereco_cliente`

## 🛠️ Tecnologias

- **Node.js** - Runtime JavaScript
- **Express** - Framework web
- **MySQL2** - Driver MySQL com Promises
- **dotenv** - Gerenciamento de variáveis de ambiente

## 📄 Licença

ISC
