import { render, screen, cleanup } from '@testing-library/react';
import RulesPage from './RulesPage';

beforeAll(() => {
  global.fetch = jest.fn(() =>
    Promise.resolve({ text: () => Promise.resolve('') })
  ) as jest.Mock;
});

afterEach(() => cleanup());

describe('RulesPage', () => {
  it('renders all rule sections', () => {
    const { container } = render(<RulesPage theme="dark" />);
    const iframes = container.querySelectorAll('iframe');
    expect(screen.getByText('Far County Rules')).toBeInTheDocument();
    expect(screen.getByText('Character Sheet')).toBeInTheDocument();
    expect(screen.getByText('Shopping List')).toBeInTheDocument();
    expect(screen.getByText('Spells')).toBeInTheDocument();
    expect(iframes).toHaveLength(1);
    expect(iframes[0]).toHaveAttribute('src', '/pdfs/charsheet.pdf');
  });
});
