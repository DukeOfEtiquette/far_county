import { render, screen } from '@testing-library/react';
import MonsterTable from './MonsterTable';

test('renders monster cuts', () => {
  render(<MonsterTable />);
  expect(screen.getByText(/Scraps/)).toBeInTheDocument();
  expect(screen.getByText(/Heart — gain three Advances/)).toBeInTheDocument();
});
