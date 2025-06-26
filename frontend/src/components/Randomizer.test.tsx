import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import Randomizer from './Randomizer';

afterEach(() => cleanup());

test('calls onCreate when Create clicked', () => {
  const onCreate = jest.fn();
  render(<Randomizer onCreate={onCreate} theme="dark" />);
  fireEvent.click(screen.getByText('Create'));
  expect(onCreate).toHaveBeenCalled();
});

test('applies theme classes to button', () => {
  render(<Randomizer onCreate={() => {}} theme="western" />);
  const btn = screen.getByText('Create') as HTMLElement;
  expect(btn.className).toContain('w-full');
  expect(btn.className).toContain('bg-gold-500');
});
