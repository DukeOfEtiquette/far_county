import { render, screen, fireEvent } from '@testing-library/react';
import AbilityItems from './AbilityItems';
import type { Ability } from '../types';

const abilities: Ability[] = [
  { name: 'One', description: 'First' },
  { name: 'Two', description: 'Second' },
];

test('renders abilities list', () => {
  render(<AbilityItems abilities={abilities} remove={() => {}} theme="dark" />);
  expect(screen.getByText('One')).toBeInTheDocument();
  expect(screen.getByText(/First/)).toBeInTheDocument();
  expect(screen.getByText('Two')).toBeInTheDocument();
});

test('calls remove with index when delete clicked', () => {
  const remove = jest.fn();
  render(<AbilityItems abilities={abilities} remove={remove} theme="dark" />);
  fireEvent.click(screen.getAllByText('x')[1]);
  expect(remove).toHaveBeenCalledWith(1);
});
