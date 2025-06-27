import { render, screen } from '@testing-library/react';
import RulesList from './RulesList';

test('renders unordered list', () => {
  render(<RulesList items={['a', 'b']} />);
  const list = screen.getByRole('list');
  expect(list.tagName).toBe('UL');
  expect(list.className).toContain('list-disc');
});

test('renders ordered list', () => {
  render(<RulesList items={['a', 'b']} ordered />);
  const list = screen.getByRole('list');
  expect(list.tagName).toBe('OL');
  expect(list.className).toContain('list-decimal');
});
