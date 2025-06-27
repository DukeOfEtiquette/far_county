import { render, screen, fireEvent } from '@testing-library/react';
import SpellsSection from './SpellsSection';
import { textClasses } from '@src/theme/styles';

const spells = ['Acid Spray'];

it('renders heading and handles remove', () => {
  const remove = jest.fn();
  render(<SpellsSection spells={spells} remove={remove} theme="dark" />);
  fireEvent.click(screen.getByText('x'));
  expect(remove).toHaveBeenCalledWith('Acid Spray');
  expect(screen.getByText('Spells')).toBeInTheDocument();
});

it('applies theme classes', () => {
  render(<SpellsSection spells={spells} remove={() => {}} theme="western" />);
  const heading = screen.getByText('Spells');
  expect(heading.className).toContain(textClasses.western);
});
