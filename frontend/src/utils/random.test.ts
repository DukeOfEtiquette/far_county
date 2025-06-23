import { roll, shuffle } from './random';

describe('random utilities', () => {
  describe('roll', () => {
    it('returns integers from 1 to s', () => {
      const spy = jest.spyOn(Math, 'random');
      spy.mockReturnValueOnce(0).mockReturnValueOnce(0.999).mockReturnValueOnce(0.42);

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
    it('returns a permutation without mutating the input', () => {
      const arr = [1, 2, 3, 4];
      const copy = [...arr];
      const result = shuffle(arr);

      expect(arr).toEqual(copy);
      expect(result).not.toBe(arr);
      expect(result.sort()).toEqual(copy.sort());
    });
  });
});
