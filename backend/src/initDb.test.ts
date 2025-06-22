let prismaMock: any;

jest.mock('@prisma/client', () => {
  prismaMock = {
    $executeRaw: jest.fn(),
    item: {
      count: jest.fn(),
      create: jest.fn(),
    },
  };
  return { PrismaClient: jest.fn(() => prismaMock) };
});

import { initDb } from './initDb';

describe('initDb', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('executes Item table creation query', async () => {
    prismaMock.item.count.mockResolvedValueOnce(1);
    await initDb();
    expect(prismaMock.$executeRaw).toHaveBeenCalled();
  });

  it('inserts default item when table is empty', async () => {
    prismaMock.item.count.mockResolvedValueOnce(0);
    await initDb();
    expect(prismaMock.item.create).toHaveBeenCalledWith({
      data: { name: 'Example Item' },
    });
  });
});
