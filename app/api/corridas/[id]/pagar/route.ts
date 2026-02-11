import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { ensureRole } from '@/lib/corrida';
import { publish } from '@/lib/realtime';

export async function POST(_: NextRequest, { params }: { params: { id: string } }) {
  await ensureRole('CLIENTE');
  const now = new Date();
  await prisma.corrida.update({
    where: { id: params.id },
    data: {
      status: 'AGUARDANDO_ACEITE',
      pagamentoAprovadoEm: now,
      aceiteExpiraEm: new Date(now.getTime() + 20 * 60 * 1000)
    }
  });
  publish('corrida:atualizada', { corridaId: params.id });
  return NextResponse.redirect(new URL('/cliente', process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'));
}
