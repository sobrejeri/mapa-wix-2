-- Create enums
CREATE TYPE "UserRole" AS ENUM ('CLIENTE', 'AGENCIA', 'ADMIN');
CREATE TYPE "CorridaStatus" AS ENUM ('RASCUNHO', 'AGUARDANDO_PAGAMENTO', 'AGUARDANDO_ACEITE', 'CONFIRMADA', 'FINALIZADA', 'SEM_ACEITE');
CREATE TYPE "TipoServico" AS ENUM ('TRANSLADO', 'PASSEIO_PRIVATIVO');

CREATE TABLE "User" (
  "id" TEXT PRIMARY KEY,
  "name" TEXT NOT NULL,
  "whatsapp" TEXT,
  "email" TEXT NOT NULL UNIQUE,
  "passwordHash" TEXT NOT NULL,
  "role" "UserRole" NOT NULL,
  "active" BOOLEAN NOT NULL DEFAULT true,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "Agency" (
  "id" TEXT PRIMARY KEY,
  "name" TEXT NOT NULL,
  "userId" TEXT NOT NULL UNIQUE,
  "active" BOOLEAN NOT NULL DEFAULT true,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "Agency_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

CREATE TABLE "Passeio" (
  "id" TEXT PRIMARY KEY,
  "nome" TEXT NOT NULL,
  "descricao" TEXT NOT NULL,
  "ativo" BOOLEAN NOT NULL DEFAULT true,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "Veiculo" (
  "id" TEXT PRIMARY KEY,
  "nome" TEXT NOT NULL,
  "capacidade" INTEGER NOT NULL,
  "precoBase" DECIMAL(10,2) NOT NULL,
  "ativo" BOOLEAN NOT NULL DEFAULT true,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "Corrida" (
  "id" TEXT PRIMARY KEY,
  "clienteId" TEXT NOT NULL,
  "agenciaId" TEXT,
  "tipoServico" "TipoServico" NOT NULL,
  "status" "CorridaStatus" NOT NULL DEFAULT 'RASCUNHO',
  "localSaida" TEXT,
  "passeioId" TEXT,
  "dataServico" TIMESTAMP(3),
  "adultos" INTEGER NOT NULL DEFAULT 0,
  "criancas" INTEGER NOT NULL DEFAULT 0,
  "observacoes" TEXT,
  "valorTotal" DECIMAL(10,2) NOT NULL,
  "comissaoPlataforma" DECIMAL(10,2) NOT NULL,
  "repasseAgencia" DECIMAL(10,2) NOT NULL,
  "pagamentoAprovadoEm" TIMESTAMP(3),
  "aceiteExpiraEm" TIMESTAMP(3),
  "aceitaEm" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "Corrida_clienteId_fkey" FOREIGN KEY ("clienteId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT "Corrida_agenciaId_fkey" FOREIGN KEY ("agenciaId") REFERENCES "Agency"("id") ON DELETE SET NULL ON UPDATE CASCADE
);

CREATE TABLE "CorridaVeiculo" (
  "id" TEXT PRIMARY KEY,
  "corridaId" TEXT NOT NULL,
  "veiculoId" TEXT NOT NULL,
  "quantidade" INTEGER NOT NULL,
  "precoUnit" DECIMAL(10,2) NOT NULL,
  CONSTRAINT "CorridaVeiculo_corridaId_fkey" FOREIGN KEY ("corridaId") REFERENCES "Corrida"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE INDEX "Corrida_status_aceiteExpiraEm_idx" ON "Corrida"("status", "aceiteExpiraEm");
CREATE INDEX "CorridaVeiculo_corridaId_idx" ON "CorridaVeiculo"("corridaId");
