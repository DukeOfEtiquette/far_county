import { render, screen, fireEvent } from '@testing-library/react';
import SpellTable from './SpellTable';
import { bgClasses } from '../theme/styles';

it('filters spells by name', () => {
  render(<SpellTable theme="dark" />);
  fireEvent.change(screen.getByLabelText('Filter spells'), {
    target: { value: 'Acid' },
  });
  expect(screen.getByText('Acid Spray')).toBeInTheDocument();
  expect(screen.queryByText('Babel')).toBeNull();
});

it('sorts spells when button clicked', () => {
  render(<SpellTable theme="dark" />);
  const firstBefore = screen.getAllByRole('row')[1].textContent;
  fireEvent.click(screen.getByText(/Sort/));
  const firstAfter = screen.getAllByRole('row')[1].textContent;
  expect(firstAfter).not.toEqual(firstBefore);
});

it('applies theme classes', () => {
  render(<SpellTable theme="western" />);
  expect(screen.getByLabelText('Filter spells').className).toContain(bgClasses.western);
});
