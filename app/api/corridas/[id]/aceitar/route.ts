import { NextRequest, NextResponse } from 'next/server';
import { aceitarCorrida, ensureRole, AcceptError } from '@/lib/corrida';

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  await ensureRole('AGENCIA');
  const userId = req.cookies.get('user_id')?.value;
  if (!userId) return NextResponse.json({ error: 'Não autenticado' }, { status: 401 });

  try {
    const corrida = await aceitarCorrida(params.id, userId);
    return NextResponse.json({ ok: true, corrida });
  } catch (error) {
    if (error instanceof AcceptError) {
      return NextResponse.json({ ok: false, message: 'Indisponível' }, { status: 409 });
    }
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 });
  }
}
