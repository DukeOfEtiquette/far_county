import { roll, shuffle } from './random';

describe('random utilities', () => {
  describe('roll', () => {
    it('returns integers from 1 to s', () => {
      const spy = jest.spyOn(Math, 'random');
      spy
        .mockReturnValueOnce(0)
        .mockReturnValueOnce(0.999)
        .mockReturnValueOnce(0.42);

      expect(roll(6)).toBe(1);
      expect(roll(6)).toBe(6);
      const result = roll(6);
      expect(result).toBeGreaterThanOrEqual(1);
      expect(result).toBeLessThanOrEqual(6);
      expect(Number.isInteger(result)).toBe(true);

      spy.mockRestore();
    });
  });

  describe('shuffle', () => {
    it('uses Fisher–Yates and does not mutate input', () => {
      const arr = [1, 2, 3, 4];
      const spy = jest.spyOn(Math, 'random');
      spy
        .mockReturnValueOnce(0.1)
        .mockReturnValueOnce(0.7)
        .mockReturnValueOnce(0.2);

      const result = shuffle(arr);

      expect(arr).toEqual([1, 2, 3, 4]);
      expect(result).toEqual([2, 4, 3, 1]);
      expect(result).not.toBe(arr);

      spy.mockRestore();
    });
  });
});
