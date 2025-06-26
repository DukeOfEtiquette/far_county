import { render, screen, fireEvent } from '@testing-library/react';
import AbilityPicker from './AbilityPicker';
import { bgClasses } from '../theme/styles';
import { ABILITIES } from '../constants/abilities';

const options = ABILITIES.slice(0, 1);

test('calls add when button clicked', () => {
  const add = jest.fn();
  render(
    <AbilityPicker
      options={options}
      choice={options[0].name}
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
    <AbilityPicker
      options={options}
      choice={options[0].name}
      setChoice={() => {}}
      add={() => {}}
      theme="western"
    />,
  );
  expect(screen.getByTestId('ability-select').className).toContain(
    bgClasses.western,
  );
});
