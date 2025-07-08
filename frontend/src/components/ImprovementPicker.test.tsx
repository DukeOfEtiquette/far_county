import { render, screen, fireEvent } from '@testing-library/react';
import ImprovementPicker from './ImprovementPicker';
import { bgClasses } from '@src/theme/styles';
import { IMPROVEMENTS } from '@src/constants/improvements';

const options = IMPROVEMENTS.slice(0, 1);

test('calls add when button clicked', () => {
  const add = jest.fn();
  render(
    <ImprovementPicker
      options={options}
      choice={options[0].name}
      setChoice={() => {}}
      skillChoice="Luck"
      setSkillChoice={() => {}}
      skills={['Luck']}
      add={add}
      theme="dark"
    />,
  );
  fireEvent.click(screen.getByText('Add'));
  expect(add).toHaveBeenCalled();
});

test('applies theme classes', () => {
  render(
    <ImprovementPicker
      options={options}
      choice={options[0].name}
      setChoice={() => {}}
      skillChoice="Luck"
      setSkillChoice={() => {}}
      skills={['Luck']}
      add={() => {}}
      theme="western"
    />,
  );
  expect(screen.getByTestId('improvement-select').className).toContain(
    bgClasses.western,
  );
});
