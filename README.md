# 🧠 StockMind AI

![Status](https://img.shields.io/badge/Status-Em%20desenvolvimento-yellow)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?logo=express&logoColor=white)

## 📖 Sobre o projeto

O **StockMind AI** é um sistema de e-commerce inteligente voltado para a comercialização de componentes de computadores, com foco em gerenciamento de estoque, automação de pedidos, compatibilidade de hardware e inteligência artificial.

O projeto busca solucionar problemas encontrados no comércio eletrônico de hardware, como compras de componentes incompatíveis, inconsistências de estoque e dificuldades na previsão de demanda.

Além das funcionalidades tradicionais de um e-commerce, o sistema pretende utilizar análise de dados e inteligência artificial para auxiliar lojistas e consumidores na tomada de decisões.

## 🎯 Diferenciais do projeto

- Verificação inteligente de compatibilidade entre componentes de computadores.
- Previsão de demanda utilizando Machine Learning.
- Controle de estoque com tratamento de concorrência.
- Integração com pagamentos e webhooks.
- Dashboard para acompanhamento de vendas e estoque.
- Arquitetura modular, escalável e testável.

## 🛠️ Tecnologias

### Backend — Implementadas

- Node.js
- TypeScript
- Express
- TSX
- npm

### Backend — Planejadas

- PostgreSQL
- Drizzle ORM
- Docker
- Zod
- JWT
- Vitest ou Jest
- Supertest

### Frontend — Planejadas

- React
- TypeScript
- Tailwind CSS
- Recharts

### Inteligência artificial e análise de dados — Planejadas

- Python
- FastAPI
- Pandas
- NumPy
- Scikit-learn

## 🏗️ Arquitetura

O backend utiliza uma arquitetura em camadas, buscando separar responsabilidades, reduzir o acoplamento e facilitar a manutenção e a implementação de testes.

**Client → Router → Controller → Service → Repository → Data**

| Camada | Responsabilidade |
|---|---|
| Routes | Definição e direcionamento dos endpoints |
| Controllers | Comunicação HTTP e tratamento das respostas |
| Services | Regras de negócio |
| Repositories | Acesso e manipulação dos dados |
| Models | Definição das estruturas de dados |
| Errors | Definição de exceções personalizadas |

### Princípios aplicados

- Injeção de dependência.
- Separação de responsabilidades.
- Programação orientada a objetos.
- Encapsulamento.
- Tipagem estática.
- Tratamento de exceções personalizadas.
- Redução de acoplamento entre camadas.

## 🚀 Funcionalidades

### Gerenciamento de produtos

- [x] Listar produtos.
- [x] Cadastrar produtos.
- [x] Buscar produtos por ID.
- [x] Atualizar produtos.
- [x] Remover produtos.
- [x] Validações básicas de regras de negócio.
- [x] Tratamento de erros personalizados.
- [ ] Validação de dados com Zod.
- [ ] Persistência no PostgreSQL.
- [ ] Paginação e filtros.

### Gerenciamento de clientes

- [ ] Cadastro de clientes.
- [ ] Listagem de clientes.
- [ ] Atualização cadastral.
- [ ] Autenticação e autorização.

### Pedidos e estoque

- [ ] Carrinho de compras.
- [ ] Histórico de pedidos.
- [ ] Controle de estoque.
- [ ] Tratamento de compras concorrentes.
- [ ] Checkout.
- [ ] Integração com pagamentos Pix.
- [ ] Processamento de webhooks.

### Inteligência artificial

- [ ] Verificação de compatibilidade de hardware.
- [ ] Recomendações de componentes.
- [ ] Previsão de demanda.
- [ ] Identificação de tendências de vendas.
- [ ] Sugestões de reposição de estoque.

## 🌐 Endpoints disponíveis

| Método | Endpoint | Descrição | Sucesso |
|---|---|---|---|
| GET | /health | Verificar disponibilidade da API | 200 |
| GET | /products | Listar produtos | 200 |
| GET | /products/:id | Buscar produto | 200 |
| POST | /products | Cadastrar produto | 201 |
| PUT | /products/:id | Atualizar produto | 200 |
| DELETE | /products/:id | Remover produto | 204 |

### Tratamento de erros

| Status HTTP | Descrição |
|---|---|
| 400 | Dados inválidos |
| 404 | Recurso não encontrado |
| 500 | Erro interno do servidor |

## 📦 Executando o projeto

### Pré-requisitos

- Node.js
- npm
- Git

Clone o repositório:

`git clone https://github.com/LucasEmanoel0/stockmind-ai.git`

Acesse o diretório do projeto:

`cd stockmind-ai`

Instale as dependências no diretório que contém o package.json:

`npm install`

Inicie o servidor de desenvolvimento:

`npm run dev`

A API estará disponível em:

http://localhost:3000

### Scripts disponíveis

| Comando | Descrição |
|---|---|
| npm run dev | Executa o servidor em desenvolvimento |
| npm run build | Compila TypeScript para JavaScript |
| npm start | Executa a versão compilada |

## 🧪 Testes

Os endpoints implementados foram testados manualmente utilizando Postman, incluindo cenários de sucesso, recursos inexistentes e dados inválidos.

A implementação de testes unitários e de integração automatizados está prevista nas próximas etapas.

## 📍 Roadmap

- [x] Sprint 01 — Configuração do ambiente backend.
- [x] Sprint 02 — Arquitetura em camadas.
- [x] Sprint 03 — CRUD de produtos em memória.
- [ ] Sprint 04 — Módulo de clientes.
- [ ] Sprint 05 — Zod e middleware de tratamento de erros.
- [ ] Sprint 06 — Docker, PostgreSQL e Drizzle ORM.
- [ ] Sprint 07 — Autenticação e autorização.
- [ ] Sprint 08 — Carrinho e pedidos.
- [ ] Sprint 09 — Controle de estoque.
- [ ] Sprint 10 — Pagamentos e webhooks.
- [ ] Sprint 11 — Testes automatizados.
- [ ] Sprint 12 — Desenvolvimento frontend.
- [ ] Sprint 13 — Compatibilidade de hardware.
- [ ] Sprint 14 — Inteligência artificial e análise de dados.
- [ ] Sprint 15 — Deploy.

## 🌱 Fluxo de desenvolvimento

O projeto utiliza Git e GitHub para versionamento, organização de tarefas e acompanhamento da evolução do código.

- **main:** versão estável.
- **develop:** integração de funcionalidades.
- **feature/*:** desenvolvimento de novas funcionalidades.
- **fix/*:** correção de problemas.

O desenvolvimento é organizado por Issues, Pull Requests e Conventional Commits.

## 🎓 Objetivo acadêmico e profissional

Este projeto faz parte da minha jornada de aprendizado em desenvolvimento Full Stack e Engenharia da Computação, aplicando conceitos de arquitetura de software, desenvolvimento de APIs REST, bancos de dados, testes, inteligência artificial e boas práticas de desenvolvimento.

## 👨‍💻 Desenvolvedor

**Lucas Emanoel Amaral Gomes**

Estudante de Engenharia da Computação — UFMA.

GitHub: https://github.com/LucasEmanoel0

---

🚧 Projeto em desenvolvimento contínuo.