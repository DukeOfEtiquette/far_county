import { PrismaClient } from '@prisma/client';
import { seedDefaultItem } from '../src/utils/seedDefaultItem';

const prisma = new PrismaClient();

async function main() {
  await seedDefaultItem(prisma);
}

main().finally(() => prisma.$disconnect());
