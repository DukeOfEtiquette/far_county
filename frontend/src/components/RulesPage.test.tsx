import { render, screen, waitFor } from '@testing-library/react';
import RulesPage from './RulesPage';

const originalFetch = global.fetch;

afterEach(() => {
  global.fetch = originalFetch;
});

it('renders fetched text', async () => {
  global.fetch = jest.fn().mockResolvedValue({ text: async () => 'hello' });
  render(<RulesPage theme="dark" />);
  await waitFor(() => expect(screen.getAllByText('hello').length).toBe(2));
});
