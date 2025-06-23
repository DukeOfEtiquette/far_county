import { render, screen, cleanup } from '@testing-library/react';
import ItemsPage from './ItemsPage';
import { bgClasses, textClasses } from '../theme/styles';
import useItemsQuery from '../hooks/useItemsQuery';

jest.mock('../hooks/useItemsQuery');

const mocked = useItemsQuery as jest.MockedFunction<typeof useItemsQuery>;

afterEach(() => {
  cleanup();
  jest.resetAllMocks();
});

describe('ItemsPage', () => {
  it('shows loading state', () => {
    mocked.mockReturnValue({
      data: undefined,
      isLoading: true,
      error: null,
    } as unknown as ReturnType<typeof useItemsQuery>);
    render(<ItemsPage theme="dark" />);
    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('shows error state', () => {
    mocked.mockReturnValue({
      data: undefined,
      isLoading: false,
      error: new Error('fail'),
    } as unknown as ReturnType<typeof useItemsQuery>);
    render(<ItemsPage theme="dark" />);
    expect(screen.getByText('Error loading items')).toBeInTheDocument();
  });

  it('renders items with theme classes', () => {
    mocked.mockReturnValue({
      data: [{ id: 1, name: 'Sword' }],
      isLoading: false,
      error: null,
    } as unknown as ReturnType<typeof useItemsQuery>);
    render(<ItemsPage theme="western" />);
    const item = screen.getByText('Sword');
    expect(item).toBeInTheDocument();
    expect(item.className).toContain(bgClasses.western);
    const list = item.closest('ul') as HTMLElement;
    expect(list.className).toContain(textClasses.western);
  });
});
