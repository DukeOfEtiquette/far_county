import { render, screen, fireEvent } from '@testing-library/react';
import AddItemModeSelect from './AddItemModeSelect';
import { bgClasses } from '@src/theme/styles';

test('calls setMode on change', () => {
  const setMode = jest.fn();
  render(<AddItemModeSelect mode="combat" setMode={setMode} theme="dark" />);
  fireEvent.change(screen.getByTestId('mode-select'), {
    target: { value: 'sundry' },
  });
  expect(setMode).toHaveBeenCalledWith('sundry');
});

test('applies theme', () => {
  render(
    <AddItemModeSelect mode="combat" setMode={() => {}} theme="western" />,
  );
  expect(screen.getByTestId('mode-select').className).toContain(
    bgClasses.western,
  );
});

test('adds aria-label', () => {
  render(<AddItemModeSelect mode="combat" setMode={() => {}} theme="dark" />);
  expect(screen.getByTestId('mode-select')).toHaveAttribute(
    'aria-label',
    'Item type',
  );
});
