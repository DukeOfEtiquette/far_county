import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import AbilityItems from './AbilityItems';
import type { Ability } from '@src/types';
import { textClasses } from '@src/theme/styles';

afterEach(() => cleanup());

test('calls remove when x clicked', () => {
  const remove = jest.fn();
  const abilities: Ability[] = [{ name: 'Jump', description: 'Leap high' }];
  render(<AbilityItems abilities={abilities} remove={remove} theme="dark" />);
  fireEvent.click(screen.getByText('x'));
  expect(remove).toHaveBeenCalledWith(0);
});

test('applies theme classes', () => {
  const abilities: Ability[] = [{ name: 'Jump', description: 'Leap high' }];
  render(
    <AbilityItems abilities={abilities} remove={() => {}} theme="western" />,
  );
  const list = screen.getByText('Jump').closest('ul') as HTMLElement;
  expect(list.className).toContain(textClasses.western);
});
