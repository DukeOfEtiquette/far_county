import { renderHook, act } from '@testing-library/react';
import { useSkillImprovement } from './useSkillImprovement';
import type { Character } from '../types';
import * as random from '../utils/random';

afterEach(() => {
  jest.restoreAllMocks();
});

const makeCharacter = (
  rating = 30,
  success = false,
  failure = false,
  name = 'Stealth',
): Character => ({
  id: '1',
  name: 'Hero',
  class: {
    name: 'Adventurer',
    favoredStatBonuses: {},
    abilities: [],
    inventory: [],
    spells: [],
    lore: [],
  },
  level: 1,
  sessions: 0,
  baseStats: { [name]: rating },
  favoredStatBonuses: {},
  skills: [{ name, type: 'Adventuring', rating, success, failure }],
  abilities: [],
  inventory: [],
  spells: [],
  lore: [],
  hp: 8,
  wounds: 0,
  damage: 0,
  dodge: 2,
  guard: 1,
});

describe('useSkillImprovement', () => {
  it('toggles success flag', () => {
    const onUpdate = jest.fn();
    const character = makeCharacter();
    const { result } = renderHook(() =>
      useSkillImprovement(character, onUpdate),
    );
    act(() => result.current.update('Stealth', 'success'));
    expect(onUpdate).toHaveBeenCalledWith({
      ...character,
      skills: [{ ...character.skills[0], success: true }],
    });
  });

  it('improves rating based on roll', () => {
    const onUpdate = jest.fn();
    const character = makeCharacter(50, true, true);
    jest
      .spyOn(random, 'roll')
      .mockImplementationOnce((s) => Math.floor(0.4 * s) + 1);
    const { result } = renderHook(() =>
      useSkillImprovement(character, onUpdate),
    );
    act(() => result.current.improve('Stealth'));
    expect(onUpdate).toHaveBeenCalledWith({
      ...character,
      skills: [
        {
          name: 'Stealth',
          type: 'Adventuring',
          rating: 53,
          success: false,
          failure: false,
        },
      ],
    });
  });

  it('caps rating at 90', () => {
    const onUpdate = jest.fn();
    const character = makeCharacter(88, true, true);
    jest
      .spyOn(random, 'roll')
      .mockImplementationOnce((s) => Math.floor(0.99 * s) + 1);
    const { result } = renderHook(() =>
      useSkillImprovement(character, onUpdate),
    );
    act(() => result.current.improve('Stealth'));
    expect(onUpdate).toHaveBeenCalledWith({
      ...character,
      skills: [
        {
          name: 'Stealth',
          type: 'Adventuring',
          rating: 90,
          success: false,
          failure: false,
        },
      ],
    });
  });

  it("doesn't improve when only success is true", () => {
    const onUpdate = jest.fn();
    const character = makeCharacter(30, true, false, 'SkillName');
    const { result } = renderHook(() =>
      useSkillImprovement(character, onUpdate),
    );
    act(() => result.current.improve('SkillName'));
    expect(onUpdate).not.toHaveBeenCalled();
    expect(character.skills[0].rating).toBe(30);
  });
});
