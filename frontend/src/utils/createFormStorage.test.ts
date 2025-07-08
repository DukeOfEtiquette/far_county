import {
  loadCreateFormState,
  saveCreateFormState,
  clearCreateFormState,
} from './createFormStorage';
import type { CreateFormState } from './createFormStorage';
import { classes } from '@src/constants/defaultData';
import { BASE_SKILL_NAMES } from '@src/constants/skills';
import { IMPROVEMENTS } from '@src/constants/improvements';
import { CREATE_FORM_KEY } from '@src/constants/storageKeys';

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  jest.restoreAllMocks();
});

describe('createFormStorage', () => {
  it('returns defaults when nothing stored', () => {
    const state = loadCreateFormState();
    expect(state).toEqual({
      name: '',
      clsName: classes[0].name,
      chosen: {},
      favoredSkill: BASE_SKILL_NAMES[0],
      loreInput: '',
      lore: [],
      spells: [],
      inventory: [],
      improvements: [],
    });
  });

  it('saves and loads state', () => {
    const state: CreateFormState = {
      name: 'Hero',
      clsName: classes[0].name,
      chosen: { Agility: 30 },
      favoredSkill: BASE_SKILL_NAMES[0],
      loreInput: 'foo',
      lore: ['bar'],
      spells: ['zap'],
      inventory: [{ name: 'Torch', low: false }],
      improvements: [
        {
          name: IMPROVEMENTS[0].name,
          description: IMPROVEMENTS[0].description,
          state: 'active',
        },
      ],
    };
    const spy = jest.spyOn(localStorage.__proto__, 'setItem');
    saveCreateFormState(state);
    expect(spy).toHaveBeenCalledWith(CREATE_FORM_KEY, JSON.stringify(state));
    const loaded = loadCreateFormState();
    expect(loaded).toEqual(state);
  });

  it('handles corrupted JSON and clears storage', () => {
    const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    const removeSpy = jest.spyOn(localStorage.__proto__, 'removeItem');
    localStorage.setItem(CREATE_FORM_KEY, 'not json');
    const result = loadCreateFormState();
    expect(errorSpy).toHaveBeenCalled();
    expect(removeSpy).toHaveBeenCalledWith(CREATE_FORM_KEY);
    expect(result).toEqual({
      name: '',
      clsName: classes[0].name,
      chosen: {},
      favoredSkill: BASE_SKILL_NAMES[0],
      loreInput: '',
      lore: [],
      spells: [],
      inventory: [],
      improvements: [],
    });
  });

  it('clears stored state', () => {
    localStorage.setItem(CREATE_FORM_KEY, '{"foo":"bar"}');
    const spy = jest.spyOn(localStorage.__proto__, 'removeItem');
    clearCreateFormState();
    expect(spy).toHaveBeenCalledWith(CREATE_FORM_KEY);
    expect(localStorage.getItem(CREATE_FORM_KEY)).toBeNull();
  });
});
