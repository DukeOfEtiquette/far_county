import { render, screen, fireEvent } from '@testing-library/react';
import SelectedSpells from './SelectedSpells';
import { textClasses } from '@src/theme/styles';

const spells = ['Acid Spray'];

test('calls remove when x clicked', () => {
  const remove = jest.fn();
  render(<SelectedSpells spells={spells} remove={remove} theme="dark" />);
  fireEvent.click(screen.getByText('x'));
  expect(remove).toHaveBeenCalledWith('Acid Spray');
});

test('applies theme classes', () => {
  render(<SelectedSpells spells={spells} remove={() => {}} theme="western" />);
  const list = screen.getByText('Acid Spray').closest('ul') as HTMLElement;
  expect(list.className).toContain(textClasses.western);
});
