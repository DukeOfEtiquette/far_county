import { seedDefaultItem } from './seedDefaultItem';

type PrismaMock = {
  item: {
    count: jest.Mock;
    create: jest.Mock;
  };
};

describe('seedDefaultItem', () => {
  let prismaMock: PrismaMock;

  beforeEach(() => {
    prismaMock = {
      item: {
        count: jest.fn(),
        create: jest.fn(),
      },
    };
  });

  it('inserts default item when table is empty', async () => {
    prismaMock.item.count.mockResolvedValueOnce(0);
    await seedDefaultItem(prismaMock as any);
    expect(prismaMock.item.count).toHaveBeenCalled();
    expect(prismaMock.item.create).toHaveBeenCalledWith({
      data: { name: 'Example Item' },
    });
  });

  it('does nothing when items already exist', async () => {
    prismaMock.item.count.mockResolvedValueOnce(1);
    await seedDefaultItem(prismaMock as any);
    expect(prismaMock.item.count).toHaveBeenCalled();
    expect(prismaMock.item.create).not.toHaveBeenCalled();
  });
});
