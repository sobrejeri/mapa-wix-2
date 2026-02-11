import { describe, expect, it, vi, beforeEach } from 'vitest';

const state = {
  corrida: {
    id: 'c1',
    status: 'AGUARDANDO_ACEITE',
    aceiteExpiraEm: new Date(Date.now() + 60_000),
    agenciaId: null as string | null
  }
};

const fakeTx = {
  agency: {
    findFirst: vi.fn(async ({ where }) => ({ id: `agency-${where.userId}` }))
  },
  corrida: {
    updateMany: vi.fn(async ({ where, data }) => {
      const canUpdate =
        state.corrida.id === where.id &&
        state.corrida.status === where.status &&
        state.corrida.agenciaId === where.agenciaId &&
        state.corrida.aceiteExpiraEm > where.aceiteExpiraEm.gt;

      if (!canUpdate) return { count: 0 };
      state.corrida.status = data.status;
      state.corrida.agenciaId = data.agenciaId;
      return { count: 1 };
    }),
    findUnique: vi.fn(async () => state.corrida)
  }
};

vi.mock('@/lib/prisma', () => ({
  prisma: {
    $transaction: async (fn: any) => fn(fakeTx)
  }
}));

vi.mock('@/lib/realtime', () => ({
  publish: vi.fn()
}));

describe('aceitarCorrida concorrência', () => {
  beforeEach(() => {
    state.corrida.status = 'AGUARDANDO_ACEITE';
    state.corrida.agenciaId = null;
  });

  it('permite apenas uma agência aceitar a corrida', async () => {
    const { aceitarCorrida } = await import('@/lib/corrida');

    const first = aceitarCorrida('c1', 'u1');
    const second = aceitarCorrida('c1', 'u2');

    const results = await Promise.allSettled([first, second]);
    const successCount = results.filter((r) => r.status === 'fulfilled').length;
    const failCount = results.filter((r) => r.status === 'rejected').length;

    expect(successCount).toBe(1);
    expect(failCount).toBe(1);
    expect(state.corrida.agenciaId).toBe('agency-u1');
  });
});
