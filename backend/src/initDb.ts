import { PrismaClient } from '@prisma/client';

export const prisma = new PrismaClient();

export async function initDb() {
  await prisma.$executeRaw`
    CREATE TABLE IF NOT EXISTS "Item" (
      "id" SERIAL PRIMARY KEY,
      "name" TEXT NOT NULL
    );
  `;

  const count = await prisma.item.count();
  if (count === 0) {
    await prisma.item.create({ data: { name: 'Example Item' } });
  }
}

export function disconnectDb() {
  return prisma.$disconnect();
}
