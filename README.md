# 🚀 Estudo de Node.js: NPM, Scripts e Variáveis de Ambiente

Este é um projeto prático e simples desenvolvido para fixar conceitos fundamentais do ecossistema **Node.js**, focado no gerenciamento de pacotes, automação via scripts e boas práticas no tratamento de dados sensíveis.

---

## 🛠️ O que aprendi neste projeto

### 1. Pacotes NPM
- Instalação e gerenciamento de dependências com o NPM.
- Uso da biblioteca **`dotenv`** para carregar variáveis de ambiente diretamente em `process.env` sem expor informações confidenciais no código.
- Padronização de estilo e qualidade de código com **`ESLint`** e **`Prettier`**.

### 2. Scripts NPM
- Configuração e execução de atalhos utilitários no `package.json`:
- `prebuild`: Automação para garantir a instalação prévia das dependências.
- `start:dev`: Execução do projeto com a flag nativa `--watch` do Node.js (`node --watch src/index.js`), reiniciando a aplicação a cada modificação.
- `test`: Execução da suíte de testes utilizando o **Test Runner nativo** do Node.js (`node --test`).
- `lint`: Análise estática do código com o **ESLint** para identificar problemas de qualidade e padrões.
- `format`: Formatação automática de todo o código da aplicação utilizando o **Prettier**.

### 3. Variáveis de Ambiente
- Proteção de dados sensíveis (usuários, senhas e chaves de banco de dados).
- Separação de credenciais do código-fonte através do arquivo `.env`.
- Criação de um arquivo modelo **`.env`** para orientar novos desenvolvedores sobre quais variáveis são necessárias.
- Configuração do **`.gitignore`** para garantir que o arquivo `.env` com credenciais irreais e a pasta `node_modules` nunca sejam versionados.

---

## 📁 Estrutura do Projeto

```text
.
├── database/
│   └── data.js          # Lógica simulada de conexão com o Banco de Dados
├── src/
│   └── index.js         # Arquivo main da aplicação
├── .env                 # Exemplo de variáveis de ambiente
├── .gitignore           # Arquivos ignorados pelo Git (.env e node_modules)
├── package.json         # Configurações do projeto, scripts e dependências
└── package-lock.json    # Instalação e backup de dependências 