import { render, screen } from '@testing-library/react';
import RulesContent from './RulesContent';

test('renders headings and tables', () => {
  render(<RulesContent />);
  expect(
    screen.getByRole('heading', { name: /FAR COUNTY/i }),
  ).toBeInTheDocument();
  expect(screen.getByText(/Class Skill Bonus/)).toBeInTheDocument();
  expect(screen.getByText('Hand Weapon')).toBeInTheDocument();
  expect(screen.getByText(/Scraps/)).toBeInTheDocument();
});
