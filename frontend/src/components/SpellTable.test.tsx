import { render, screen, fireEvent } from '@testing-library/react';
import SpellTable from './SpellTable';
import { SPELLS } from '../constants/spells';

it('filters spells by query', () => {
  render(<SpellTable theme="dark" />);
  fireEvent.change(screen.getByPlaceholderText(/filter/i), {
    target: { value: 'Acid' },
  });
  expect(screen.getByText('Acid Spray')).toBeInTheDocument();
  expect(screen.queryByText('Anthropomorphize')).toBeNull();
});

it('toggles sort order', () => {
  render(<SpellTable theme="dark" />);
  const button = screen.getByText(/sort/i);
  expect(screen.getAllByRole('row')[1]).toHaveTextContent('Acid Spray');
  fireEvent.click(button);
  const lastName = SPELLS.map((s) => s.name)
    .sort()
    .pop();
  expect(screen.getAllByRole('row')[1]).toHaveTextContent(lastName as string);
});
