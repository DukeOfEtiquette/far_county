import { render, screen, fireEvent } from '@testing-library/react';
import ThemeToggle from './ThemeToggle';

test('calls onClick when clicked', () => {
  const onClick = jest.fn();
  render(<ThemeToggle onClick={onClick} />);
  fireEvent.click(screen.getByRole('button'));
  expect(onClick).toHaveBeenCalled();
});

test('renders logo image', () => {
  render(<ThemeToggle onClick={() => {}} className="foo" />);
  const img = screen.getByAltText('Far County Logo');
  expect(img).toBeInTheDocument();
  expect(img.getAttribute('src')).toContain('data:image/png;base64');
});
