import { render, screen, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import fs from 'fs';
import path from 'path';
import RulesPage from './RulesPage';

jest.mock('react-markdown', () => ({
  __esModule: true,
  default: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
}));

const rules = fs.readFileSync(
  path.join(__dirname, '../../public/far_county_rules.md'),
  'utf8',
);

beforeEach(() => {
  // @ts-expect-error fetch is not typed in jsdom
  global.fetch = jest.fn(() =>
    Promise.resolve({ text: () => Promise.resolve(rules) }),
  );
});

afterEach(() => {
  cleanup();
  // @ts-expect-error fetch is not typed in jsdom
  global.fetch.mockReset();
});

describe('RulesPage', () => {
  it('renders rules content', async () => {
    render(
      <MemoryRouter>
        <RulesPage theme="dark" />
      </MemoryRouter>,
    );
    expect(
      await screen.findByText(/far county/i, { exact: false }),
    ).toBeInTheDocument();
    expect(screen.getByText(/core rules/i)).toBeInTheDocument();
    expect(screen.getByText(/spellcasting/i)).toBeInTheDocument();
  });

  it('contains spellcasting anchor', async () => {
    render(
      <MemoryRouter>
        <RulesPage theme="dark" />
      </MemoryRouter>,
    );
    expect(
      await screen.findByText(/spellcasting/i, { exact: false }),
    ).toBeInTheDocument();
  });
});
