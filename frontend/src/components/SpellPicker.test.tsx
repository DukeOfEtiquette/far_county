import { render, screen, fireEvent } from '@testing-library/react';
import SpellPicker from './SpellPicker';
import { bgClasses } from '../theme/styles';
import { SPELLS } from '../constants/spells';

test('calls add when button clicked', () => {
  const add = jest.fn();
  render(
    <SpellPicker
      choice={SPELLS[0].name}
      setChoice={() => {}}
      add={add}
      theme="dark"
    />,
  );
  fireEvent.click(screen.getByText('Add'));
  expect(add).toHaveBeenCalled();
});

test('applies theme classes', () => {
  render(
    <SpellPicker
      choice={SPELLS[0].name}
      setChoice={() => {}}
      add={() => {}}
      theme="western"
    />,
  );
  expect(screen.getByTestId('spell-select').className).toContain(
    bgClasses.western,
  );
});
