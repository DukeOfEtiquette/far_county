import { render, screen, act } from '@testing-library/react';
import ScrollToTop from './ScrollToTop';

beforeEach(() => {
  Object.defineProperty(window, 'scrollY', { value: 0, writable: true });
  window.scrollTo = jest.fn();
});

test('button hidden until scrolled past threshold', () => {
  render(<ScrollToTop theme="dark" />);
  expect(screen.queryByLabelText('Scroll to top')).not.toBeInTheDocument();
  act(() => {
    Object.defineProperty(window, 'scrollY', { value: 200, writable: true });
    window.dispatchEvent(new Event('scroll'));
  });
  expect(screen.getByLabelText('Scroll to top')).toBeInTheDocument();
});

test('clicking button scrolls to top', () => {
  render(<ScrollToTop theme="dark" />);
  act(() => {
    Object.defineProperty(window, 'scrollY', { value: 200, writable: true });
    window.dispatchEvent(new Event('scroll'));
  });
  screen.getByLabelText('Scroll to top').click();
  expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
});
