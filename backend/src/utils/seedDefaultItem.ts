import type { PrismaClient } from '@prisma/client';

export async function seedDefaultItem(prisma: PrismaClient) {
  const count = await prisma.item.count();
  if (count === 0) {
    await prisma.item.create({ data: { name: 'Example Item' } });
  }
}
