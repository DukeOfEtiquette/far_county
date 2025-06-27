import { render, screen } from '@testing-library/react';
import BonusTable from './BonusTable';

test('renders bonus rows', () => {
  render(<BonusTable />);
  expect(screen.getByText('Hand Weapon')).toBeInTheDocument();
  expect(screen.getByText('Shotgun')).toBeInTheDocument();
});
