import { CorridaStatus, TipoServico } from '@prisma/client';
import { prisma } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';

export default async function ClientePage() {
  const user = await getCurrentUser();
  const corridas = user
    ? await prisma.corrida.findMany({ where: { clienteId: user.id }, orderBy: { createdAt: 'desc' } })
    : [];

  return (
    <main className="mx-auto max-w-4xl space-y-6 p-6">
      <h1 className="text-2xl font-bold">Portal Cliente</h1>
      <p>Faça login com /api/auth/login e role CLIENTE. Este MVP cria corrida de passeio privativo.</p>
      <form action="/api/corridas" method="post" className="grid gap-2 rounded bg-white p-4 shadow">
        <input type="hidden" name="tipoServico" value={TipoServico.PASSEIO_PRIVATIVO} />
        <label>Local de saída<input className="w-full rounded border p-2" name="localSaida" required /></label>
        <label>Passeio ID<input className="w-full rounded border p-2" name="passeioId" required /></label>
        <label>Veículos (JSON: [{{"veiculoId":"...","quantidade":1}}])<textarea className="w-full rounded border p-2" name="veiculos" required /></label>
        <label>Nome<input className="w-full rounded border p-2" name="nome" required /></label>
        <label>WhatsApp<input className="w-full rounded border p-2" name="whatsapp" required /></label>
        <label>Data<input className="w-full rounded border p-2" type="date" name="dataServico" required /></label>
        <label>Adultos<input className="w-full rounded border p-2" type="number" name="adultos" min={0} defaultValue={2} /></label>
        <label>Crianças<input className="w-full rounded border p-2" type="number" name="criancas" min={0} defaultValue={0} /></label>
        <label>Observações<textarea className="w-full rounded border p-2" name="observacoes" /></label>
        <button className="rounded bg-blue-600 p-2 font-semibold text-white">Criar corrida e seguir para pagamento</button>
      </form>

      <section>
        <h2 className="mb-2 text-xl font-semibold">Minhas corridas</h2>
        <ul className="space-y-2">
          {corridas.map((corrida) => (
            <li className="rounded bg-white p-3 shadow" key={corrida.id}>
              <div className="font-mono text-sm">{corrida.id}</div>
              <div>Status: <strong>{corrida.status}</strong></div>
              {corrida.status === CorridaStatus.AGUARDANDO_PAGAMENTO && (
                <form action={`/api/corridas/${corrida.id}/pagar`} method="post" className="mt-2">
                  <button className="rounded bg-amber-500 px-3 py-1 text-white">Simular pagamento aprovado</button>
                </form>
              )}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
