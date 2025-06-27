import { render, screen, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '@src/App';
import NotFoundPage from './NotFoundPage';
import { textClasses } from '@src/theme/styles';

jest.mock('react-router-dom', () => {
  const actual = jest.requireActual('react-router-dom');
  return {
    ...actual,
    BrowserRouter: ({ children }: { children: React.ReactNode }) => (
      <MemoryRouter initialEntries={['/unknown']}>{children}</MemoryRouter>
    ),
  };
});

afterEach(() => cleanup());

test('renders fallback for unknown URL', () => {
  render(<App />);
  expect(screen.getByText('Page Not Found')).toBeInTheDocument();
});

test('applies theme classes', () => {
  const { container } = render(<NotFoundPage theme="western" />);
  expect(container.querySelector('h2')?.className).toContain(
    textClasses.western,
  );
});
