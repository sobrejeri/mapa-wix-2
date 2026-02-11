import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.passeio.createMany({
    data: [
      { nome: 'Lagoa do Paraíso', descricao: 'Passeio de dia completo para lagoa.' },
      { nome: 'Pedra Furada', descricao: 'Roteiro clássico em Jericoacoara.' },
      { nome: 'Litoral Leste', descricao: 'Tour privativo pelas lagoas e praias.' }
    ],
    skipDuplicates: true
  });

  await prisma.veiculo.createMany({
    data: [
      { nome: 'Buggy 4x4', capacidade: 4, precoBase: 550 },
      { nome: 'Hilux', capacidade: 6, precoBase: 700 },
      { nome: 'Van Executiva', capacidade: 15, precoBase: 1200 }
    ],
    skipDuplicates: true
  });
}

main().finally(async () => prisma.$disconnect());
