import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function initDb() {
  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS "Item" (
      "id" SERIAL PRIMARY KEY,
      "name" TEXT NOT NULL
    );
  `);

  const count = await prisma.item.count();
  if (count === 0) {
    await prisma.item.create({ data: { name: 'Example Item' } });
  }
}
