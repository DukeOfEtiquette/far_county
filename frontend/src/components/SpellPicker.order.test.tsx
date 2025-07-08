import { render, screen } from '@testing-library/react';
import SpellPicker from './SpellPicker';

jest.mock('@src/constants/spells', () => ({
  __esModule: true,
  SPELLS: [
    { name: 'Wormhole', description: '' },
    { name: 'Acid Spray', description: '' },
    { name: 'Babel', description: '' },
  ],
}));

test('options are sorted alphabetically', () => {
  render(
    <SpellPicker
      choice="Acid Spray"
      setChoice={() => {}}
      add={() => {}}
      theme="dark"
    />,
  );
  const options = screen.getAllByRole('option').map((o) => o.textContent);
  expect(options).toEqual(['Acid Spray', 'Babel', 'Wormhole']);
});
