import { CorridaStatus } from '@prisma/client';
import { prisma } from '@/lib/prisma';

export default async function AgenciaPage() {
  const now = new Date();
  const emDisputa = await prisma.corrida.findMany({
    where: { status: CorridaStatus.AGUARDANDO_ACEITE, aceiteExpiraEm: { gt: now } },
    orderBy: { createdAt: 'desc' }
  });

  const historico = await prisma.corrida.findMany({
    where: { status: { in: [CorridaStatus.CONFIRMADA, CorridaStatus.FINALIZADA] } },
    orderBy: { createdAt: 'desc' },
    take: 20
  });

  return (
    <main className="mx-auto max-w-4xl space-y-6 p-6">
      <h1 className="text-2xl font-bold">Portal Agência</h1>
      <p>Atualizações em tempo real via SSE no endpoint /api/realtime.</p>

      <section>
        <h2 className="text-xl font-semibold">Em disputa</h2>
        <div className="space-y-2">
          {emDisputa.map((corrida) => (
            <form key={corrida.id} action={`/api/corridas/${corrida.id}/aceitar`} method="post" className="rounded bg-white p-3 shadow">
              <div className="font-mono text-sm">{corrida.id}</div>
              <button className="mt-2 rounded bg-emerald-600 px-3 py-1 text-white">ACEITAR</button>
            </form>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold">Histórico</h2>
        <ul className="space-y-2">
          {historico.map((corrida) => (
            <li key={corrida.id} className="rounded bg-white p-3 shadow">
              <div className="font-mono text-sm">{corrida.id}</div>
              <div>{corrida.status}</div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
