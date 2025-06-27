import { renderHook, act, screen, cleanup } from '@testing-library/react';
import { MutableRefObject } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import useCharacterImport from './useCharacterImport';

afterEach(() => {
  cleanup();
  toast.dismiss();
});

describe('useCharacterImport', () => {
  it('calls onImport with selected file and clears input', async () => {
    const onImport = jest.fn().mockResolvedValue(true);
    const { result } = renderHook(() => useCharacterImport(onImport), {
      wrapper: ({ children }) => (
        <>
          {children}
          <ToastContainer />
        </>
      ),
    });

    const input = document.createElement('input');
    input.type = 'file';
    (
      result.current.fileRef as MutableRefObject<HTMLInputElement | null>
    ).current = input;

    const file = new File(['[]'], 'chars.json', { type: 'application/json' });
    const event = {
      target: { files: [file], value: 'x' },
    } as unknown as React.ChangeEvent<HTMLInputElement>;

    await act(async () => {
      await result.current.handleImport(event);
    });

    expect(onImport).toHaveBeenCalledWith(file);
    expect(event.target.value).toBe('');
  });

  it('shows success toast when import succeeds', async () => {
    const onImport = jest.fn().mockResolvedValue(true);
    const { result } = renderHook(() => useCharacterImport(onImport), {
      wrapper: ({ children }) => (
        <>
          {children}
          <ToastContainer />
        </>
      ),
    });

    const file = new File(['[]'], 'chars.json', { type: 'application/json' });
    const event = {
      target: { files: [file], value: 'x' },
    } as unknown as React.ChangeEvent<HTMLInputElement>;

    await act(async () => {
      await result.current.handleImport(event);
    });

    expect(await screen.findByText('Characters imported')).toBeInTheDocument();
  });
});
