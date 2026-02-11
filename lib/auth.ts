import { cookies } from 'next/headers';
import { prisma } from '@/lib/prisma';

export async function getCurrentUser() {
  const userId = cookies().get('user_id')?.value;
  if (!userId) return null;
  return prisma.user.findUnique({ where: { id: userId }, include: { agency: true } });
}
