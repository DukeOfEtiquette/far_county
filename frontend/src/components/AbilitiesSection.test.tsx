import { render, screen, fireEvent } from '@testing-library/react';
import AbilitiesSection from './AbilitiesSection';
import { textClasses } from '@src/theme/styles';

const abilities = ['Cheat Death'];

it('renders heading and handles remove', () => {
  const remove = jest.fn();
  render(
    <AbilitiesSection abilities={abilities} remove={remove} theme="dark" />,
  );
  fireEvent.click(screen.getByText('x'));
  expect(remove).toHaveBeenCalledWith(0);
  expect(screen.getByText('Abilities')).toBeInTheDocument();
});

it('applies theme classes', () => {
  render(
    <AbilitiesSection
      abilities={abilities}
      remove={() => {}}
      theme="western"
    />,
  );
  const heading = screen.getByText('Abilities');
  expect(heading.className).toContain(textClasses.western);
});
