interface Item {
  id: number;
  name: string;
}

let items: Item[] = [];

class MockPrismaClient {
  item = {
    count: jest.fn(async () => items.length),
    create: jest.fn(async ({ data }: { data: { name: string } }) => {
      const newItem = { id: items.length + 1, name: data.name };
      items.push(newItem);
      return newItem;
    }),
  };
  $disconnect = jest.fn(async () => undefined);
}

jest.mock('@prisma/client', () => ({
  PrismaClient: jest.fn(() => new MockPrismaClient()),
}));

describe('seed script', () => {
  beforeEach(() => {
    items = [];
    jest.clearAllMocks();
  });

  it('creates item when table is empty', async () => {
    await import('./seed');
    expect(items).toHaveLength(1);
    expect(items[0]).toEqual({ id: 1, name: 'Example Item' });
  });

  it('does not create duplicate items on rerun', async () => {
    await import('./seed');
    jest.resetModules();
    await import('./seed');
    expect(items).toHaveLength(1);
  });
});
