# Giro Jeri

Aplicativo **mobile-first** para reservas de translados privativos e passeios em Jericoacoara.

## Objetivo
Simplificar a jornada de reserva com interface limpa, fluxo rápido e regras de preço padronizadas para operação.

## Regras principais
- Translado é sempre **privativo**.
- Preço = **rota + veículo + adicionais + sazonalidade**.
- Passageiros **não** definem preço diretamente; apenas filtram veículos compatíveis.
- Alta temporada: **julho a janeiro**, com acréscimo de **10%**.

## Estrutura do projeto
- `app/`: front-end mobile/web responsivo.
- `backend/`: API, regras de negócio e persistência.
- `docs/`: documentação de produto, fluxos e telas.
- `data/`: dados iniciais para seed e testes (`rotas`, `veiculos`, `adicionais`, `precos`, `sazonalidade`).
- `.github/workflows/`: automações de CI/CD.

## Stack sugerida
- Front-end: React Native (Expo) ou Next.js.
- Back-end: Node.js + NestJS/Express.
- ORM: Prisma.
- Banco: PostgreSQL.

## Como começar
1. Instale dependências em `app/` e `backend/`.
2. Suba o banco PostgreSQL.
3. Configure variáveis de ambiente.
4. Rode migrações e seed no backend.
5. Inicie app e API em paralelo.

## Fluxo principal (MVP)
1. Home.
2. Seleção de rota de translado.
3. Preenchimento de detalhes (data, horário, passageiros, bagagens, observações).
4. Escolha de veículo compatível.
5. Simulação de preço.
6. Criação da reserva.
7. Confirmação da solicitação com número da reserva.
8. Acompanhamento de status e CTA para WhatsApp.

## Roadmap resumido
- **Fase 1:** documentação, layout base, fluxo de translado, pricing.
- **Fase 2:** reservas, status, painel interno, notificações.
- **Fase 3:** passeios completos, pagamentos, multi-região, parceiros.

## Validação rápida do front-end
```bash
cd app
npm install
npm run dev
```
Acesse a URL local mostrada no terminal (ex.: `http://localhost:5173`).
