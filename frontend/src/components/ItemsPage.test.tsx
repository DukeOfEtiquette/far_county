import { render, screen, cleanup } from '@testing-library/react';
import { ToastContainer } from 'react-toastify';
import ItemsPage from './ItemsPage';
import { bgClasses, textClasses } from '@src/theme/styles';
import useItemsQuery from '@src/hooks/useItemsQuery';

jest.mock('../hooks/useItemsQuery');

const mocked = useItemsQuery as jest.MockedFunction<typeof useItemsQuery>;
let errorSpy: jest.SpyInstance;

afterEach(() => {
  cleanup();
  jest.resetAllMocks();
  errorSpy?.mockRestore();
});

describe('ItemsPage', () => {
  it('shows loading state', () => {
    mocked.mockReturnValue({
      data: undefined,
      isLoading: true,
      error: null,
    } as unknown as ReturnType<typeof useItemsQuery>);
    render(
      <>
        <ItemsPage theme="dark" />
        <ToastContainer />
      </>,
    );
    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('shows error toast', async () => {
    const err = new Error('fail');
    errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    mocked.mockReturnValue({
      data: undefined,
      isLoading: false,
      error: err,
    } as unknown as ReturnType<typeof useItemsQuery>);
    render(
      <>
        <ItemsPage theme="dark" />
        <ToastContainer />
      </>,
    );
    expect(await screen.findByText('Error loading items')).toBeInTheDocument();
    expect(errorSpy).toHaveBeenCalledWith(err);
  });

  it('renders items with theme classes', () => {
    mocked.mockReturnValue({
      data: [{ id: 1, name: 'Sword' }],
      isLoading: false,
      error: null,
    } as unknown as ReturnType<typeof useItemsQuery>);
    render(
      <>
        <ItemsPage theme="western" />
        <ToastContainer />
      </>,
    );
    const item = screen.getByText('Sword');
    expect(item).toBeInTheDocument();
    expect(item.className).toContain(bgClasses.western);
    const list = item.closest('ul') as HTMLElement;
    expect(list.className).toContain(textClasses.western);
  });
});
