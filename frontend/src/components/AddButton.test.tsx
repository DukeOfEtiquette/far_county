import { render, screen, fireEvent } from '@testing-library/react';
import AddButton from './AddButton';
import { bgClasses, textClasses } from '@src/theme/styles';

test('calls onClick when button is clicked', () => {
  const handleClick = jest.fn();
  render(<AddButton onClick={handleClick} disabled={false} theme="dark" />);
  fireEvent.click(screen.getByTestId('add-button'));
  expect(handleClick).toHaveBeenCalled();
});

test('disables button via prop', () => {
  render(<AddButton onClick={() => {}} disabled={true} theme="dark" />);
  expect(screen.getByTestId('add-button')).toBeDisabled();
});

test('applies theme classes', () => {
  render(<AddButton onClick={() => {}} disabled={false} theme="western" />);
  const btn = screen.getByTestId('add-button');
  expect(btn.className).toContain(bgClasses.western);
  expect(btn.className).toContain(textClasses.western);
});

test('sets aria-label', () => {
  render(<AddButton onClick={() => {}} disabled={false} theme="dark" />);
  expect(screen.getByTestId('add-button')).toHaveAttribute(
    'aria-label',
    'Add item',
  );
});
