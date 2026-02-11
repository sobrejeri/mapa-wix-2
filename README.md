# Giro Jeri (PWA)

Aplicação web com 3 portais (**Cliente**, **Agência** e **Admin**) para corridas de translado/passeio com disputa competitiva entre agências.

## Stack
- Next.js 14 + TypeScript + Tailwind
- Postgres + Prisma (migrations + seeds)
- SSE para atualização em tempo real
- PWA (manifest + service worker + ícone placeholder)

## Fluxos implementados

### Cliente
1. Login por API (`POST /api/auth/login`, role `CLIENTE`).
2. Cadastro de corrida de `PASSEIO_PRIVATIVO`:
   - Local de saída
   - Passeio
   - Veículos múltiplos e quantidade (JSON)
   - Dados adicionais (nome, whatsapp, data, adultos, crianças, observações)
3. Pagamento (simulado) por `POST /api/corridas/:id/pagar`.
4. Após pagamento aprovado:
   - status `AGUARDANDO_ACEITE`
   - `aceiteExpiraEm = agora + 20 minutos`

### Agência
- Vê corridas em disputa (`AGUARDANDO_ACEITE` e não expiradas).
- Primeira agência que aceita vence.
- Demais tentativas recebem `409 Indisponível` sem revelar vencedora.

### Admin
- Dashboard com contagem por status.
- Fila “Em disputa”.
- Fila “Sem aceite” (`SEM_ACEITE` após expiração).
- Financeiro: faturamento bruto, comissão plataforma (15%) e repasse agência (85%).

## Comissão e split marketplace
Existe camada de serviço em `lib/split.ts` com:
- cálculo de comissão fixa (15% / 85%)
- placeholder para criação de preferência marketplace do Mercado Pago

> Sem segredos hardcoded no frontend.

## Anti-concorrência (aceite)
`lib/corrida.ts` usa transação serializable + `updateMany` com filtro atômico:
- aceita apenas se `status = AGUARDANDO_ACEITE`, `aceiteExpiraEm > now` e `agenciaId = null`
- evita dupla aceitação em corrida competitiva

## Setup local

### 1) Instalação
```bash
npm install
```

### 2) Ambiente
Crie `.env`:
```bash
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/giro_jeri"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### 3) Banco
```bash
npx prisma migrate deploy
npm run prisma:seed
```

### 4) Executar
```bash
npm run dev
```

## Endpoints úteis
- `POST /api/auth/login`
  ```json
  {
    "email": "cliente@girojeri.com",
    "name": "Cliente Demo",
    "role": "CLIENTE"
  }
  ```
- `POST /api/corridas`
  - FormData da tela cliente
- `POST /api/corridas/:id/pagar`
- `POST /api/corridas/:id/aceitar`
- `GET /api/realtime` (SSE)

## Testes
Teste básico de concorrência:
```bash
npm test
```
Arquivo: `tests/aceitar-corrida.test.ts`
