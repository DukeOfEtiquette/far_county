import { render, screen, fireEvent } from '@testing-library/react';
import SpellTable from './SpellTable';
import { textClasses } from '../theme/styles';

it('filters spells by name', () => {
  render(<SpellTable theme="dark" />);
  fireEvent.change(screen.getByLabelText('filter spells'), {
    target: { value: 'Befuddle' },
  });
  expect(screen.getByText('Befuddle')).toBeInTheDocument();
  expect(screen.queryByText('Acid Spray')).toBeNull();
});

it('applies theme classes', () => {
  render(<SpellTable theme="western" />);
  const table = screen.getByRole('table');
  expect(table.className).toContain(textClasses.western);
});
