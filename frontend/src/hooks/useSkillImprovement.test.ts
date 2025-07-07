import { renderHook, act } from '@testing-library/react';
import { useSkillImprovement } from './useSkillImprovement';
import type { Character } from '@src/types';
import * as random from '@src/utils/random';
import { makeCharacter } from '@src/test-utils/makeCharacter';

afterEach(() => {
  jest.restoreAllMocks();
});

const createCharacter = (
  rating = 30,
  success = false,
  failure = false,
  name = 'Stealth',
): Character =>
  makeCharacter({
    skills: [{ name, type: 'Adventuring', rating, success, failure }],
    dodge: 2,
    guard: 1,
  });

describe('useSkillImprovement', () => {
  it('toggles success flag', () => {
    const onUpdate = jest.fn();
    const character = createCharacter();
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
    const character = createCharacter(50, true, true);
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

  it('updates derived stats when improving agility', () => {
    const onUpdate = jest.fn();
    const character = makeCharacter({
      skills: [
        {
          name: 'Agility',
          type: 'Saves',
          rating: 30,
          success: true,
          failure: true,
        },
        {
          name: 'Grit',
          type: 'Saves',
          rating: 20,
          success: false,
          failure: false,
        },
        {
          name: 'Brawling',
          type: 'Combat',
          rating: 10,
          success: false,
          failure: false,
        },
      ],
      dodge: 3,
      guard: 1,
      hp: 10,
    });
    jest.spyOn(random, 'roll').mockReturnValueOnce(2);
    const { result } = renderHook(() =>
      useSkillImprovement(character, onUpdate),
    );
    act(() => result.current.improve('Agility'));
    expect(onUpdate).toHaveBeenCalledWith({
      ...character,
      skills: [
        {
          name: 'Agility',
          type: 'Saves',
          rating: 32,
          success: false,
          failure: false,
        },
        character.skills[1],
        character.skills[2],
      ],
      hp: 10,
      dodge: 3,
      guard: 1,
    });
  });

  it('caps rating at 90', () => {
    const onUpdate = jest.fn();
    const character = createCharacter(88, true, true);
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
    const character = createCharacter(30, true, false, 'SkillName');
    const { result } = renderHook(() =>
      useSkillImprovement(character, onUpdate),
    );
    act(() => result.current.improve('SkillName'));
    expect(onUpdate).not.toHaveBeenCalled();
    expect(character.skills[0].rating).toBe(30);
  });
});
