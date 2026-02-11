import { CorridaStatus } from '@prisma/client';
import { prisma } from '@/lib/prisma';
import { expirarCorridasSemAceite } from '@/lib/corrida';

export default async function AdminPage() {
  await expirarCorridasSemAceite();

  const [counts, emDisputa, semAceite, faturamento] = await Promise.all([
    prisma.corrida.groupBy({ by: ['status'], _count: { status: true } }),
    prisma.corrida.findMany({ where: { status: CorridaStatus.AGUARDANDO_ACEITE }, take: 20, orderBy: { createdAt: 'desc' } }),
    prisma.corrida.findMany({ where: { status: CorridaStatus.SEM_ACEITE }, take: 20, orderBy: { createdAt: 'desc' } }),
    prisma.corrida.aggregate({
      _sum: { valorTotal: true, comissaoPlataforma: true, repasseAgencia: true },
      where: { status: { in: [CorridaStatus.CONFIRMADA, CorridaStatus.FINALIZADA] } }
    })
  ]);

  return (
    <main className="mx-auto max-w-5xl space-y-6 p-6">
      <h1 className="text-2xl font-bold">Admin</h1>
      <section className="rounded bg-white p-4 shadow">
        <h2 className="font-semibold">Dashboard por status</h2>
        <ul className="grid gap-2 sm:grid-cols-3">
          {counts.map((entry) => <li key={entry.status}>{entry.status}: {entry._count.status}</li>)}
        </ul>
      </section>

      <section className="rounded bg-white p-4 shadow">
        <h2 className="font-semibold">Em disputa</h2>
        {emDisputa.map((c) => <div key={c.id} className="font-mono text-sm">{c.id}</div>)}
      </section>

      <section className="rounded bg-white p-4 shadow">
        <h2 className="font-semibold">Sem aceite</h2>
        {semAceite.map((c) => <div key={c.id} className="font-mono text-sm">{c.id}</div>)}
      </section>

      <section className="rounded bg-white p-4 shadow">
        <h2 className="font-semibold">Financeiro</h2>
        <p>Faturamento: R$ {String(faturamento._sum.valorTotal ?? 0)}</p>
        <p>Comissão plataforma (15%): R$ {String(faturamento._sum.comissaoPlataforma ?? 0)}</p>
        <p>Repasse agências (85%): R$ {String(faturamento._sum.repasseAgencia ?? 0)}</p>
      </section>
    </main>
  );
}
