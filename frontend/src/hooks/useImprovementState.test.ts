import { renderHook, act } from '@testing-library/react';
import useImprovementState from './useImprovementState';
import type { Improvement } from '@src/types';
import { IMPROVEMENTS } from '@src/constants/improvements';
import { BASE_SKILL_NAMES } from '@src/constants/skills';

afterEach(() => {
  jest.restoreAllMocks();
});

describe('useImprovementState', () => {
  it('adds ability from options', () => {
    const onChange = jest.fn();
    const opts = IMPROVEMENTS.slice(0, 1);
    const { result } = renderHook(() =>
      useImprovementState([], onChange, opts, BASE_SKILL_NAMES),
    );
    act(() => result.current.add());
    expect(onChange).toHaveBeenCalledWith([
      {
        name: opts[0].name,
        description: opts[0].description,
        state: opts[0].type === 'permanent' ? 'permanent' : 'active',
      },
    ]);
  });

  it('prepends ability to existing list', () => {
    const existing: Improvement[] = [
      { name: 'Old', description: 'desc', state: 'active' },
    ];
    const onChange = jest.fn();
    const opts = IMPROVEMENTS.slice(0, 1);
    const { result } = renderHook(() =>
      useImprovementState(existing, onChange, opts, BASE_SKILL_NAMES),
    );
    act(() => result.current.add());
    expect(onChange).toHaveBeenCalledWith([
      {
        name: opts[0].name,
        description: opts[0].description,
        state: opts[0].type === 'permanent' ? 'permanent' : 'active',
      },
      ...existing,
    ]);
  });

  it('removes ability by index', () => {
    const improvementsList: Improvement[] = [
      {
        name: IMPROVEMENTS[0].name,
        description: IMPROVEMENTS[0].description,
        state: 'active',
      },
    ];
    const onChange = jest.fn();
    const { result } = renderHook(() =>
      useImprovementState(
        improvementsList,
        onChange,
        IMPROVEMENTS,
        BASE_SKILL_NAMES,
      ),
    );
    act(() => result.current.remove(0));
    expect(onChange).toHaveBeenCalledWith([]);
  });

  it('toggles used state', () => {
    const imps: Improvement[] = [
      { name: 'Cheat Death', description: 'desc', state: 'active' },
    ];
    const onChange = jest.fn();
    const { result } = renderHook(() =>
      useImprovementState(imps, onChange, IMPROVEMENTS, BASE_SKILL_NAMES),
    );
    act(() => result.current.toggleUsed(0));
    expect(onChange).toHaveBeenCalledWith([
      { name: 'Cheat Death', description: 'desc', state: 'used' },
    ]);
  });

  it('enforces single active Cheat Death', () => {
    const imps: Improvement[] = [
      { name: 'Cheat Death', description: 'desc', state: 'active' },
    ];
    const onChange = jest.fn();
    const { result } = renderHook(() =>
      useImprovementState(imps, onChange, IMPROVEMENTS, BASE_SKILL_NAMES),
    );
    act(() => result.current.add());
    expect(onChange).not.toHaveBeenCalled();
  });

  it('enforces single active Cheat Danger', () => {
    const imps: Improvement[] = [
      { name: 'Cheat Danger', description: 'desc', state: 'active' },
    ];
    const onChange = jest.fn();
    const { result } = renderHook(() =>
      useImprovementState(imps, onChange, IMPROVEMENTS, BASE_SKILL_NAMES),
    );
    act(() => {
      result.current.setChoice('Cheat Danger');
    });
    act(() => {
      result.current.add();
    });
    expect(onChange).not.toHaveBeenCalled();
  });

  it('blocks additional Cheat Danger after toggling others', () => {
    const imps: Improvement[] = [
      { name: 'Cheat Death', description: 'desc', state: 'active' },
      { name: 'Cheat Danger', description: 'desc', state: 'active' },
    ];
    const onChange = jest.fn();
    const { result, rerender } = renderHook(
      ({ improvements }) =>
        useImprovementState(
          improvements,
          onChange,
          IMPROVEMENTS,
          BASE_SKILL_NAMES,
        ),
      {
        initialProps: { improvements: imps },
      },
    );
    act(() => {
      result.current.toggleUsed(0);
    });
    rerender({ improvements: onChange.mock.calls[0][0] });
    act(() => {
      result.current.setChoice('Cheat Danger');
    });
    act(() => {
      result.current.add();
    });
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('ignores blank input', () => {
    const onChange = jest.fn();
    const { result } = renderHook(() =>
      useImprovementState([], onChange, IMPROVEMENTS, BASE_SKILL_NAMES),
    );
    act(() => result.current.setChoice(''));
    act(() => result.current.add());
    expect(onChange).not.toHaveBeenCalled();
  });
});
