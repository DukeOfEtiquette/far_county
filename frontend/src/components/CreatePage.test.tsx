const mockNavigate = jest.fn();

jest.mock('react-router-dom', () => {
  const actual = jest.requireActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import CreatePage from './CreatePage';

afterEach(() => {
  cleanup();
  mockNavigate.mockReset();
});

test('creates character and navigates home', () => {
  const onCreate = jest.fn();
  render(
    <MemoryRouter>
      <CreatePage onCreate={onCreate} theme="dark" />
    </MemoryRouter>,
  );

  fireEvent.change(screen.getByPlaceholderText('Name'), {
    target: { value: 'Hero' },
  });
  fireEvent.click(screen.getAllByText('Random')[0]);
  fireEvent.click(screen.getAllByText('Random')[1]);
  fireEvent.click(screen.getByText('Create'));

  expect(onCreate).toHaveBeenCalled();
  expect(mockNavigate).toHaveBeenCalledWith('/');
});
