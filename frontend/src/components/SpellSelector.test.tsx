import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import SpellSelector from './SpellSelector';
import { textClasses } from '@src/theme/styles';
import { SPELLS } from '@src/constants/spells';

afterEach(() => cleanup());

test('adds a spell', () => {
  const onChange = jest.fn();
  render(
    <SpellSelector
      spells={[]}
      onChange={onChange}
      spellPower={2}
      theme="dark"
    />,
  );
  fireEvent.click(screen.getByText('Add'));
  expect(onChange).toHaveBeenCalledWith([SPELLS[0].name]);
});

test('removes a spell', () => {
  const onChange = jest.fn();
  render(
    <SpellSelector
      spells={[SPELLS[0].name]}
      onChange={onChange}
      spellPower={2}
      theme="dark"
    />,
  );
  fireEvent.click(screen.getByText('x'));
  expect(onChange).toHaveBeenCalledWith([]);
});

test('applies theme classes', () => {
  render(
    <SpellSelector
      spells={[]}
      onChange={() => {}}
      spellPower={2}
      theme="western"
    />,
  );
  expect(screen.getByText('Spells').className).toContain(textClasses.western);
});

test('renders picker before selected spells', () => {
  render(
    <SpellSelector
      spells={[SPELLS[0].name]}
      onChange={() => {}}
      spellPower={2}
      theme="dark"
    />,
  );
  const picker = screen.getByTestId('spell-select');
  const listItem = screen.getByRole('listitem');
  expect(
    picker.compareDocumentPosition(listItem) & Node.DOCUMENT_POSITION_FOLLOWING,
  ).toBeTruthy();
});

test('shows spell power and tooltip', () => {
  render(
    <SpellSelector
      spells={[]}
      onChange={() => {}}
      spellPower={5}
      spellPowerTip="2 + 3 = 5"
      theme="dark"
    />,
  );
  expect(screen.getByText('Spell Power: 5')).toBeInTheDocument();
  expect(screen.getByText('2 + 3 = 5')).toBeInTheDocument();
});
