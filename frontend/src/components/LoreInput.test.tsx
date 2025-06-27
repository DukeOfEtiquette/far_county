import { render, screen, fireEvent } from '@testing-library/react';
import LoreInput from './LoreInput';
import { bgClasses, textClasses } from '@src/theme/styles';

test('calls addLore on click', () => {
  const addLore = jest.fn();
  render(
    <LoreInput value="" onChange={() => {}} addLore={addLore} theme="dark" />,
  );
  fireEvent.click(screen.getByText('Add'));
  expect(addLore).toHaveBeenCalled();
});

test('applies theme classes', () => {
  render(
    <LoreInput
      value=""
      onChange={() => {}}
      addLore={() => {}}
      theme="western"
    />,
  );
  const input = screen.getByPlaceholderText('Add lore');
  expect(input.className).toContain(bgClasses.western);
  expect(input.className).toContain(textClasses.western);
});
