import { render, screen } from '@testing-library/react';
import RulesParagraph from './RulesParagraph';

test('centers designed by text', () => {
  render(<RulesParagraph text="Designed by" />);
  const p = screen.getByText(/Designed/);
  expect(p.className).toContain('text-center');
});

test('renders without class otherwise', () => {
  render(<RulesParagraph text="Hello" />);
  const p = screen.getByText('Hello');
  expect(p.className).toBe('');
});
