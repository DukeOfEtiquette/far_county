import { render, screen, fireEvent } from '@testing-library/react';
import SelectedAbilities from './SelectedAbilities';
import { textClasses } from '@src/theme/styles';

const abilities = ['Cheat Death'];

test('calls remove when x clicked', () => {
  const remove = jest.fn();
  render(
    <SelectedAbilities abilities={abilities} remove={remove} theme="dark" />,
  );
  fireEvent.click(screen.getByText('x'));
  expect(remove).toHaveBeenCalledWith(0);
});

test('applies theme classes', () => {
  render(
    <SelectedAbilities
      abilities={abilities}
      remove={() => {}}
      theme="western"
    />,
  );
  const list = screen.getByText('Cheat Death').closest('ul') as HTMLElement;
  expect(list.className).toContain(textClasses.western);
});
