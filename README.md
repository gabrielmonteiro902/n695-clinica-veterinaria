# Clínica Patas & Cia

Sistema Web para cadastrar os tutores de uma clínica veterinária e os animais de cada um.
Atividade da disciplina N695 — Desenvolvimento de Plataformas Web (cenário 1).

## O que o sistema faz

- Cria, lista, atualiza e exclui **tutores**.
- Cria, lista, atualiza e exclui os **animais** de cada tutor.
- Um tutor pode ter vários animais; cada animal pertence a um tutor.

### Regras validadas

| Regra | Onde está |
|---|---|
| Campos obrigatórios | `src/services/validation.ts` |
| Telefone em formato válido | `src/services/validation.ts` |
| Data de nascimento válida e não futura | `src/services/validation.ts` |
| Tutor com animais não pode ser excluído | `src/services/tutorService.ts` e `db/schema.sql` |

## Tecnologias

Next.js (React e TypeScript), PostgreSQL com o driver `pg` e Zod para validação.

## Organização em camadas

```text
src/app/tutores, src/components   Interface (telas e formulários)
src/lib                           Consumo do serviço Web pela interface
src/app/api, src/http             Serviço Web (rotas HTTP e respostas)
src/services                      Regras de negócio e validação
src/data                          Acesso ao banco de dados
db/                               Estrutura do banco
```

## Serviço Web

| Método | Endereço | Operação |
|---|---|---|
| GET | `/api/tutores` | Listar tutores |
| POST | `/api/tutores` | Criar tutor |
| GET | `/api/tutores/:id` | Buscar tutor |
| PUT | `/api/tutores/:id` | Atualizar tutor |
| DELETE | `/api/tutores/:id` | Excluir tutor |
| GET | `/api/tutores/:id/animais` | Listar animais do tutor |
| POST | `/api/tutores/:id/animais` | Criar animal |
| GET | `/api/animais/:id` | Buscar animal |
| PUT | `/api/animais/:id` | Atualizar animal |
| DELETE | `/api/animais/:id` | Excluir animal |

Erros voltam no formato `{ "mensagem": "...", "campos": { "telefone": "..." } }`, com os
status 400 (dados inválidos), 404 (não encontrado), 409 (conflito) e 500 (erro interno).

## Como executar

Requer Node.js 22.9 ou superior e um banco PostgreSQL.

```bash
npm install
cp .env.example .env.local   # preencha DATABASE_URL
npm run db:setup             # cria as tabelas
npm run dev                  # http://localhost:3000
```

Com a aplicação rodando, os testes do serviço Web são executados com `npm test`.

## Publicação

Aplicação: https://n695-clinica-veterinaria.vercel.app (Vercel, com banco PostgreSQL no Neon).
A cada publicação, o script `vercel-build` cria as tabelas que ainda não existem antes do build.

## Uso de IA generativa

Este projeto foi desenvolvido com apoio de IA generativa (Claude Code).
