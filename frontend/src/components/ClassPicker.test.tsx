import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import ClassPicker from './ClassPicker';
import type { CharacterClass } from '@src/types';
import { bgClasses, textClasses } from '@src/theme/styles';

afterEach(() => cleanup());

const classes: CharacterClass[] = [
  {
    name: 'Fighter',
    skillBonuses: {},
    improvements: [],
    inventory: [],
    spells: [],
    lore: [],
  },
  {
    name: 'Adventurer',
    skillBonuses: {},
    improvements: [],
    inventory: [],
    spells: [],
    lore: [],
  },
];

test('calls onChange when selection changes', () => {
  const onChange = jest.fn();
  render(
    <ClassPicker
      value="Fighter"
      classes={classes}
      onChange={onChange}
      theme="dark"
    />,
  );
  fireEvent.change(screen.getByDisplayValue('Fighter'), {
    target: { value: 'Adventurer' },
  });
  expect(onChange).toHaveBeenCalledWith('Adventurer');
});

test('applies theme classes', () => {
  const { container } = render(
    <ClassPicker
      value="Fighter"
      classes={classes}
      onChange={() => {}}
      theme="western"
    />,
  );
  const select = container.querySelector('select') as HTMLElement;
  expect(select.className).toContain(bgClasses.western);
  expect(select.className).toContain(textClasses.western);
});
