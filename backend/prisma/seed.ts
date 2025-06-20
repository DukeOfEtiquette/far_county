import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const count = await prisma.item.count();
  if (count === 0) {
    await prisma.item.create({ data: { name: 'Example Item' } });
  }
}

main().finally(() => prisma.$disconnect());
