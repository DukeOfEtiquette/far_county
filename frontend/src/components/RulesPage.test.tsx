import { render, screen, cleanup } from '@testing-library/react';
import RulesPage from './RulesPage';
import useTextFile from '../hooks/useTextFile';

jest.mock('../hooks/useTextFile');

const mocked = useTextFile as jest.MockedFunction<typeof useTextFile>;

afterEach(() => {
  cleanup();
  jest.resetAllMocks();
});

describe('RulesPage', () => {
  it('renders all rule sections', () => {
    mocked.mockReturnValue({
      data: 'text',
      isLoading: false,
      error: null,
    } as unknown as ReturnType<typeof useTextFile>);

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
