import { render, screen } from '@testing-library/react';
import MonsterRareTable from './MonsterRareTable';

test('renders rare organ rows', () => {
  render(<MonsterRareTable />);
  expect(screen.getByText(/Eyes — gain special sense/)).toBeInTheDocument();
  expect(
    screen.getByText(/Hide\/Scales — armour \+2 Guard/),
  ).toBeInTheDocument();
});
