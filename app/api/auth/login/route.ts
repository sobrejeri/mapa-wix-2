import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { UserRole } from '@prisma/client';

export async function POST(req: NextRequest) {
  const body = await req.json();
  const role = body.role as UserRole;
  const email = body.email as string;

  const user = await prisma.user.upsert({
    where: { email },
    update: { role, active: true },
    create: {
      email,
      role,
      name: body.name ?? email,
      passwordHash: 'dev-only',
      whatsapp: body.whatsapp
    }
  });

  if (role === UserRole.AGENCIA) {
    await prisma.agency.upsert({
      where: { userId: user.id },
      update: { active: true },
      create: { userId: user.id, name: `${user.name} Agência` }
    });
  }

  const res = NextResponse.json({ ok: true, userId: user.id, role: user.role });
  res.cookies.set('user_id', user.id, { httpOnly: true, path: '/' });
  return res;
}
