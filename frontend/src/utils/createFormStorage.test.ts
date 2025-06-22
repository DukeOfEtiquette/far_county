import {
  loadCreateFormState,
  saveCreateFormState,
  clearCreateFormState,
} from './createFormStorage';
import { classes } from '../constants/defaultData';

const KEY = 'farcounty-create-form';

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
      loreInput: '',
      lore: [],
      spells: [],
      inventory: [],
    });
  });

  it('saves and loads state', () => {
    const state = {
      name: 'Hero',
      clsName: classes[1].name,
      chosen: { Agility: 30 },
      loreInput: 'foo',
      lore: ['bar'],
      spells: ['zap'],
      inventory: [{ name: 'Torch', low: false }],
    };
    const spy = jest.spyOn(localStorage.__proto__, 'setItem');
    saveCreateFormState(state);
    expect(spy).toHaveBeenCalledWith(KEY, JSON.stringify(state));
    const loaded = loadCreateFormState();
    expect(loaded).toEqual(state);
  });

  it('handles corrupted JSON and clears storage', () => {
    const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    const removeSpy = jest.spyOn(localStorage.__proto__, 'removeItem');
    localStorage.setItem(KEY, 'not json');
    const result = loadCreateFormState();
    expect(errorSpy).toHaveBeenCalled();
    expect(removeSpy).toHaveBeenCalledWith(KEY);
    expect(result).toEqual({
      name: '',
      clsName: classes[0].name,
      chosen: {},
      loreInput: '',
      lore: [],
      spells: [],
      inventory: [],
    });
  });

  it('clears stored state', () => {
    localStorage.setItem(KEY, '{"foo":"bar"}');
    const spy = jest.spyOn(localStorage.__proto__, 'removeItem');
    clearCreateFormState();
    expect(spy).toHaveBeenCalledWith(KEY);
    expect(localStorage.getItem(KEY)).toBeNull();
  });
});
