import { renderHook, act } from '@testing-library/react';
import useCreateCharacter from './useCreateCharacter';
import { baseSkills, classes } from '@src/constants/defaultData';
import { COMBAT_TOOLS } from '@src/constants/combatTools';
import { RANDOM_NAMES, SUNDRY_OPTIONS } from '@src/constants/randomData';
import { SPELLS } from '@src/constants/spells';
import * as gen from '@src/utils/generateCharacter';
import * as random from '@src/utils/random';
import type { Character } from '@src/types';
import { CREATE_FORM_KEY } from '@src/constants/storageKeys';
import { IMPROVEMENTS } from '@src/constants/improvements';
import type { ImprovementInfo } from '@src/types/improvementInfo';

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  jest.restoreAllMocks();
});

describe('useCreateCharacter', () => {
  it('randomizes stats and options deterministically', () => {
    jest.spyOn(Math, 'random').mockReturnValue(0.5);
    jest.spyOn(random, 'shuffle').mockImplementation((a) => [...a]);
    const { result } = renderHook(() => useCreateCharacter(jest.fn()));
    act(() => {
      result.current.randomizeStats();
      result.current.randomizeOptions();
    });
    expect(result.current.chosen).toEqual({
      [baseSkills[0]]: 60,
      [baseSkills[1]]: 60,
      [baseSkills[2]]: 50,
      [baseSkills[3]]: 50,
      [baseSkills[4]]: 40,
      [baseSkills[5]]: 40,
    });
    const index = Math.floor(0.5 * COMBAT_TOOLS.length);
    expect(result.current.inventory).toEqual([
      COMBAT_TOOLS[index],
      { name: SUNDRY_OPTIONS[0], low: false },
      { name: SUNDRY_OPTIONS[1], low: false },
      { name: SUNDRY_OPTIONS[2], low: false },
    ]);
    expect(result.current.spells).toEqual([
      SPELLS[0].name,
      SPELLS[1].name,
      SPELLS[2].name,
    ]);
  });

  it('fills name when randomizing options and name is blank', () => {
    jest.spyOn(Math, 'random').mockReturnValue(0.5);
    const { result } = renderHook(() => useCreateCharacter(jest.fn()));
    act(() => {
      result.current.randomizeOptions();
    });
    expect(result.current.name).toBe(RANDOM_NAMES[5]);
  });

  it('preserves name when randomizing options if already set', () => {
    jest.spyOn(Math, 'random').mockReturnValue(0.5);
    const { result } = renderHook(() => useCreateCharacter(jest.fn()));
    act(() => {
      result.current.setName('Hero');
    });
    act(() => {
      result.current.randomizeOptions();
    });
    expect(result.current.name).toBe('Hero');
  });

  it('toggles skill values', () => {
    const { result } = renderHook(() => useCreateCharacter(jest.fn()));
    act(() => result.current.toggle('Stealth', 60));
    expect(result.current.chosen).toEqual({ Stealth: 60 });
    act(() => result.current.toggle('Stealth', 60));
    expect(result.current.chosen).toEqual({ Stealth: 20 });
  });

  it('adds lore and clears input', () => {
    const { result } = renderHook(() => useCreateCharacter(jest.fn()));
    act(() => {
      result.current.setLoreInput(' mystery ');
    });
    act(() => {
      result.current.addLore();
    });
    expect(result.current.lore).toEqual(['mystery']);
    expect(result.current.loreInput).toBe('');
  });

  it('adds and removes improvements', () => {
    const { result } = renderHook(() => useCreateCharacter(jest.fn()));
    act(() => {
      result.current.addImprovement('Cheat Death');
      result.current.addImprovement('Cheat Death');
    });
    expect(result.current.improvements).toEqual([
      {
        name: 'Cheat Death',
        description:
          IMPROVEMENTS.find(
            (imp: ImprovementInfo) => imp.name === 'Cheat Death',
          )?.description || '',
        state: 'active',
      },
      {
        name: 'Cheat Death',
        description:
          IMPROVEMENTS.find(
            (imp: ImprovementInfo) => imp.name === 'Cheat Death',
          )?.description || '',
        state: 'active',
      },
    ]);
    act(() => {
      result.current.removeImprovement(0);
    });
    expect(result.current.improvements).toEqual([
      {
        name: 'Cheat Death',
        description:
          IMPROVEMENTS.find(
            (imp: ImprovementInfo) => imp.name === 'Cheat Death',
          )?.description || '',
        state: 'active',
      },
    ]);
  });

  it('prepends improvements when adding', () => {
    const { result } = renderHook(() => useCreateCharacter(jest.fn()));
    act(() => {
      result.current.addImprovement('First');
      result.current.addImprovement('Second');
    });
    expect(result.current.improvements.map((i) => i.name)).toEqual([
      'Second',
      'First',
    ]);
  });

  it('creates character and resets state', () => {
    const onCreate = jest.fn();
    const char = {
      id: '1',
      name: 'Hero',
      class: classes[0],
      level: 1,
      sessions: 0,
      baseStats: {},
      skills: [],
      improvements: [],
      inventory: [],
      spells: [],
      lore: [],
      notes: [],
      hp: 8,
      wounds: 0,
      damage: 0,
      guard: 0,
      dodge: 0,
      spellPower: 2,
    };
    jest.spyOn(gen, 'generateCharacter').mockReturnValue(char as Character);
    const { result } = renderHook(() => useCreateCharacter(onCreate));
    act(() => {
      result.current.setName('Hero');
      result.current.handleCreate();
    });
    expect(onCreate).toHaveBeenCalledWith(char);
    expect(result.current.name).toBe('');
    expect(localStorage.getItem(CREATE_FORM_KEY)).toBe(
      '{"name":"","clsName":"Adventurer","chosen":{},"loreInput":"","lore":[],"spells":[],"inventory":[],"improvements":[]}',
    );
  });

  it('clears state without creating', () => {
    const onCreate = jest.fn();
    const { result } = renderHook(() => useCreateCharacter(onCreate));
    act(() => {
      result.current.setName('Hero');
      result.current.setLoreInput('note');
      result.current.addLore();
    });
    act(() => {
      result.current.clearForm();
    });
    expect(onCreate).not.toHaveBeenCalled();
    expect(result.current.name).toBe('');
    expect(result.current.lore).toEqual([]);
    expect(localStorage.getItem(CREATE_FORM_KEY)).toBe(
      '{"name":"","clsName":"Adventurer","chosen":{},"loreInput":"","lore":[],"spells":[],"inventory":[],"improvements":[]}',
    );
  });
});
