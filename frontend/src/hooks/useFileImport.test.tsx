import { renderHook, act, screen } from '@testing-library/react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import useFileImport from './useFileImport';

it('calls onImport and clears the input on success', async () => {
  const onImport = jest.fn().mockResolvedValue(true);
  const { result } = renderHook(() => useFileImport(onImport), {
    wrapper: ({ children }) => (
      <>
        {children}
        <ToastContainer />
      </>
    ),
  });
  const input = document.createElement('input');
  const file = new File(['{}'], 'chars.json');
  Object.defineProperty(input, 'files', {
    value: [file],
  });
  input.value = 'something';
  await act(async () => {
    await result.current.handleImport({
      target: input,
    } as React.ChangeEvent<HTMLInputElement>);
  });
  expect(onImport).toHaveBeenCalledWith(file);
  expect(input.value).toBe('');
  expect(await screen.findByText('Characters imported')).toBeInTheDocument();
});

it('opens the file dialog', () => {
  const { result } = renderHook(() => useFileImport(jest.fn()));
  const click = jest.fn();
  result.current.fileRef.current = { click } as unknown as HTMLInputElement;
  act(() => result.current.openFileDialog());
  expect(click).toHaveBeenCalled();
});
