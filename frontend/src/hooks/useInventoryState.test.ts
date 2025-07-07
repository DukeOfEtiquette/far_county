import { renderHook, act } from '@testing-library/react';
import useInventoryState from './useInventoryState';
import { COMBAT_TOOLS } from '@src/constants/combatTools';
import { MAX_INVENTORY_ITEMS } from '@src/constants/limits';
import type { InventoryItem } from '@src/types';

afterEach(() => {
  jest.restoreAllMocks();
});

describe('useInventoryState', () => {
  it('adds combat items', () => {
    const onChange = jest.fn();
    const { result } = renderHook(() => useInventoryState(['Bow'], onChange));
    act(() => result.current.add());
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith(['Bow', COMBAT_TOOLS[0]]);
  });

  it('adds sundry items and clears input', () => {
    const onChange = jest.fn();
    const { result } = renderHook(() => useInventoryState([], onChange));
    act(() => result.current.setMode('sundry'));
    act(() => result.current.setText(' rope '));
    act(() => result.current.add());
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith([{ name: 'rope', low: false }]);
    expect(result.current.text).toBe('');
  });

  it('removes items by index', () => {
    const items: InventoryItem[] = ['Bow', { name: 'Torch', low: false }];
    const onChange = jest.fn();
    const { result } = renderHook(() => useInventoryState(items, onChange));
    act(() => result.current.remove(0));
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith([{ name: 'Torch', low: false }]);
  });

  it('toggles low flag on sundry items', () => {
    const items: InventoryItem[] = [{ name: 'Torch', low: false }];
    const onChange = jest.fn();
    const { result } = renderHook(() => useInventoryState(items, onChange));
    act(() => result.current.toggleLow(0));
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith([{ name: 'Torch', low: true }]);
  });

  it('ignores toggleLow for combat items', () => {
    const items: InventoryItem[] = ['Bow'];
    const onChange = jest.fn();
    const { result } = renderHook(() => useInventoryState(items, onChange));
    act(() => result.current.toggleLow(0));
    expect(onChange).not.toHaveBeenCalled();
  });

  it(`allows exceeding the ${MAX_INVENTORY_ITEMS} item limit`, () => {
    const items = Array(MAX_INVENTORY_ITEMS).fill('Bow');
    const onChange = jest.fn();
    const { result } = renderHook(() => useInventoryState(items, onChange));
    act(() => result.current.add());
    expect(onChange).toHaveBeenCalledWith([...items, COMBAT_TOOLS[0]]);
  });

  it('ignores blank sundry input', () => {
    const onChange = jest.fn();
    const { result } = renderHook(() => useInventoryState([], onChange));
    act(() => result.current.setMode('sundry'));
    act(() => result.current.setText('   '));
    act(() => result.current.add());
    expect(onChange).not.toHaveBeenCalled();
  });
});
