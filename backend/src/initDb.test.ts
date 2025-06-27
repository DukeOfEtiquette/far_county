jest.mock('@src/utils/seedDefaultItem', () => ({
  seedDefaultItem: jest.fn(),
}));

const { seedDefaultItem } = require('@src/utils/seedDefaultItem');

interface PrismaMock {
  item: {
    count: jest.Mock;
    create: jest.Mock;
  };
}

let prismaMock: PrismaMock;

jest.mock('@prisma/client', () => {
  prismaMock = {
    item: {
      count: jest.fn(),
      create: jest.fn(),
    },
  } as PrismaMock;
  return { PrismaClient: jest.fn(() => prismaMock) };
});

import { prisma, initDb } from './initDb';

describe('initDb', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('delegates to seedDefaultItem with prisma', async () => {
    await initDb();
    expect(seedDefaultItem).toHaveBeenCalledWith(prisma);
  });
});
