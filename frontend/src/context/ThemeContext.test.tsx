import { render, fireEvent } from '@testing-library/react';
import { ThemeProvider, useThemeContext } from './ThemeContext';
import { THEME_KEY } from '@src/constants/storageKeys';

function TestButton() {
  const { theme, cycle } = useThemeContext();
  return (
    <button onClick={cycle} data-theme={theme}>
      theme
    </button>
  );
}

describe('ThemeContext', () => {
  let store: Record<string, string>;

  beforeEach(() => {
    store = {};
    Object.defineProperty(window, 'localStorage', {
      value: {
        getItem: jest.fn((key: string) => store[key] ?? null),
        setItem: jest.fn((key: string, val: string) => {
          store[key] = val;
        }),
        removeItem: jest.fn((key: string) => {
          delete store[key];
        }),
        clear: jest.fn(() => {
          store = {};
        }),
      },
      writable: true,
      configurable: true,
    });
    document.documentElement.className = '';
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('uses dark theme by default', () => {
    const { getByRole } = render(
      <ThemeProvider>
        <TestButton />
      </ThemeProvider>,
    );
    const btn = getByRole('button');
    expect(btn.getAttribute('data-theme')).toBe('dark');
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });

  it('reads stored theme from localStorage', () => {
    (window.localStorage.getItem as jest.Mock).mockReturnValue('western');
    const { getByRole } = render(
      <ThemeProvider>
        <TestButton />
      </ThemeProvider>,
    );
    const btn = getByRole('button');
    expect(btn.getAttribute('data-theme')).toBe('western');
    expect(document.documentElement.classList.contains('western')).toBe(true);
  });

  it('cycles themes and persists changes', () => {
    const { getByRole } = render(
      <ThemeProvider>
        <TestButton />
      </ThemeProvider>,
    );
    const btn = getByRole('button');
    fireEvent.click(btn);
    expect(btn.getAttribute('data-theme')).toBe('western');
    expect(window.localStorage.setItem).toHaveBeenLastCalledWith(
      THEME_KEY,
      'western',
    );
    fireEvent.click(btn);
    expect(btn.getAttribute('data-theme')).toBe('light');
    expect(window.localStorage.setItem).toHaveBeenLastCalledWith(
      THEME_KEY,
      'light',
    );
    fireEvent.click(btn);
    expect(btn.getAttribute('data-theme')).toBe('eldritch');
    expect(window.localStorage.setItem).toHaveBeenLastCalledWith(
      THEME_KEY,
      'eldritch',
    );
  });
});
