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

import { initDb } from './initDb';

describe('initDb', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('checks existing items', async () => {
    prismaMock.item.count.mockResolvedValueOnce(1);
    await initDb();
    expect(prismaMock.item.count).toHaveBeenCalled();
    expect(prismaMock.item.create).not.toHaveBeenCalled();
  });

  it('inserts default item when table is empty', async () => {
    prismaMock.item.count.mockResolvedValueOnce(0);
    await initDb();
    expect(prismaMock.item.create).toHaveBeenCalledWith({
      data: { name: 'Example Item' },
    });
  });
});
