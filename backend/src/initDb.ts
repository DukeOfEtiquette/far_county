import { PrismaClient } from '@prisma/client';
import { seedDefaultItem } from '@src/utils/seedDefaultItem';

export const prisma = new PrismaClient();

export async function initDb() {
  await seedDefaultItem(prisma);
}

export function disconnectDb() {
  return prisma.$disconnect();
}
