import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import AbilitySelector from './AbilitySelector';
import { textClasses } from '../theme/styles';
import type { Ability } from '../types';

afterEach(() => cleanup());

test('adds an ability', () => {
  const onChange = jest.fn();
  render(<AbilitySelector abilities={[]} onChange={onChange} theme="dark" />);
  fireEvent.change(screen.getByPlaceholderText('Ability name'), {
    target: { value: 'Sneak Attack' },
  });
  fireEvent.change(screen.getByPlaceholderText('Description'), {
    target: { value: 'Extra damage from stealth' },
  });
  fireEvent.click(screen.getByText('Add'));
  expect(onChange).toHaveBeenCalledWith([
    { name: 'Sneak Attack', description: 'Extra damage from stealth' },
  ]);
});

test('removes an ability', () => {
  const ability: Ability = { name: 'Test', description: 'Desc' };
  const onChange = jest.fn();
  render(
    <AbilitySelector abilities={[ability]} onChange={onChange} theme="dark" />,
  );
  fireEvent.click(screen.getByText('x'));
  expect(onChange).toHaveBeenCalledWith([]);
});

test('applies theme classes', () => {
  render(
    <AbilitySelector abilities={[]} onChange={() => {}} theme="western" />,
  );
  expect(screen.getByPlaceholderText('Ability name').className).toContain(
    textClasses.western,
  );
});
