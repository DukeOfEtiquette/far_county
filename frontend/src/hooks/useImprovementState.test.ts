import { renderHook, act } from '@testing-library/react';
import useImprovementState from './useImprovementState';
import type { Improvement } from '@src/types';
import { IMPROVEMENTS } from '@src/constants/improvements';

afterEach(() => {
  jest.restoreAllMocks();
});

describe('useImprovementState', () => {
  it('adds improvement from options', () => {
    const onChange = jest.fn();
    const opts = IMPROVEMENTS.slice(0, 1);
    const { result } = renderHook(() =>
      useImprovementState([], onChange, opts),
    );
    act(() => result.current.add());
    expect(onChange).toHaveBeenCalledWith([
      { name: opts[0].name, description: opts[0].description },
    ]);
  });

  it('removes improvement by index', () => {
    const improvementsArr: Improvement[] = [
      { name: IMPROVEMENTS[0].name, description: IMPROVEMENTS[0].description },
    ];
    const onChange = jest.fn();
    const { result } = renderHook(() =>
      useImprovementState(improvementsArr, onChange, IMPROVEMENTS),
    );
    act(() => result.current.remove(0));
    expect(onChange).toHaveBeenCalledWith([]);
  });

  it('ignores blank input', () => {
    const onChange = jest.fn();
    const { result } = renderHook(() =>
      useImprovementState([], onChange, IMPROVEMENTS),
    );
    act(() => result.current.setChoice(''));
    act(() => result.current.add());
    expect(onChange).not.toHaveBeenCalled();
  });
});
