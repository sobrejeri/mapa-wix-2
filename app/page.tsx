import Link from 'next/link';

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl space-y-6 p-8">
      <h1 className="text-3xl font-bold">Giro Jeri</h1>
      <p>PWA com 3 portais (Cliente, Agência e Admin).</p>
      <div className="grid gap-3 sm:grid-cols-3">
        <Link className="rounded bg-blue-600 p-4 text-center text-white" href="/cliente">Portal Cliente</Link>
        <Link className="rounded bg-emerald-600 p-4 text-center text-white" href="/agencia">Portal Agência</Link>
        <Link className="rounded bg-violet-600 p-4 text-center text-white" href="/admin">Portal Admin</Link>
      </div>
    </main>
  );
}
