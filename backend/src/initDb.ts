import { PrismaClient } from '@prisma/client';

export const prisma = new PrismaClient();

export async function initDb() {
  const count = await prisma.item.count();
  if (count === 0) {
    await prisma.item.create({ data: { name: 'Example Item' } });
  }
}

export function disconnectDb() {
  return prisma.$disconnect();
}
