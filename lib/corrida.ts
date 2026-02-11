import { CorridaStatus, Prisma, UserRole } from '@prisma/client';
import { prisma } from '@/lib/prisma';
import { publish } from '@/lib/realtime';

export class AcceptError extends Error {}

export async function aceitarCorrida(corridaId: string, agencyUserId: string) {
  return prisma.$transaction(async (tx) => {
    const agency = await tx.agency.findFirst({ where: { userId: agencyUserId, active: true } });
    if (!agency) throw new AcceptError('Agência inválida.');

    const now = new Date();
    const updated = await tx.corrida.updateMany({
      where: {
        id: corridaId,
        status: CorridaStatus.AGUARDANDO_ACEITE,
        aceiteExpiraEm: { gt: now },
        agenciaId: null
      },
      data: {
        status: CorridaStatus.CONFIRMADA,
        agenciaId: agency.id,
        aceitaEm: now
      }
    });

    if (updated.count === 0) {
      throw new AcceptError('Indisponível');
    }

    const corrida = await tx.corrida.findUnique({ where: { id: corridaId } });
    publish('corrida:atualizada', { corridaId });
    return corrida;
  }, { isolationLevel: Prisma.TransactionIsolationLevel.Serializable });
}

export async function expirarCorridasSemAceite() {
  const now = new Date();
  const result = await prisma.corrida.updateMany({
    where: {
      status: CorridaStatus.AGUARDANDO_ACEITE,
      aceiteExpiraEm: { lte: now }
    },
    data: { status: CorridaStatus.SEM_ACEITE }
  });
  if (result.count > 0) publish('corrida:atualizada', { expired: result.count });
  return result.count;
}

export async function ensureRole(expected: UserRole) {
  const { getCurrentUser } = await import('@/lib/auth');
  const user = await getCurrentUser();
  if (!user || user.role !== expected) {
    throw new Error('Não autorizado');
  }
  return user;
}
