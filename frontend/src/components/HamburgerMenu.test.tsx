const mockNavigate = jest.fn();

jest.mock('react-router-dom', () => {
  const actual = jest.requireActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import HamburgerMenu from './HamburgerMenu';

describe('HamburgerMenu', () => {
  afterEach(() => {
    mockNavigate.mockReset();
  });

  it('opens and closes when clicking button and link', () => {
    render(
      <MemoryRouter>
        <HamburgerMenu
          theme="dark"
          onExport={() => {}}
          onImport={async () => true}
        />
      </MemoryRouter>,
    );
    const button = screen.getByLabelText('Open menu');
    fireEvent.click(button);
    expect(screen.getByText('Far County')).toBeInTheDocument();
    expect(screen.getByText('Spells')).toBeInTheDocument();
    fireEvent.click(screen.getByText('Create'));
    expect(screen.queryByText('Far County')).not.toBeInTheDocument();
  });

  it('closes when clicking outside', () => {
    render(
      <MemoryRouter>
        <HamburgerMenu
          theme="dark"
          onExport={() => {}}
          onImport={async () => true}
        />
      </MemoryRouter>,
    );
    fireEvent.click(screen.getByLabelText('Open menu'));
    expect(screen.getByText('Far County')).toBeInTheDocument();
    fireEvent.mouseDown(document.body);
    expect(screen.queryByText('Far County')).not.toBeInTheDocument();
  });

  it('uses light theme styles when provided', () => {
    render(
      <MemoryRouter>
        <HamburgerMenu
          theme="light"
          onExport={() => {}}
          onImport={async () => true}
        />
      </MemoryRouter>,
    );
    fireEvent.click(screen.getByLabelText('Open menu'));
    const menu = screen.getByLabelText('Close menu')
      .parentElement as HTMLDivElement;
    expect(menu.className).toContain('bg-white');
  });

  it('positions drawer on the left', () => {
    render(
      <MemoryRouter>
        <HamburgerMenu
          theme="dark"
          onExport={() => {}}
          onImport={async () => true}
        />
      </MemoryRouter>,
    );
    fireEvent.click(screen.getByLabelText('Open menu'));
    const menu = screen.getByLabelText('Close menu')
      .parentElement as HTMLDivElement;
    expect(menu.className).toContain('left-0');
    expect(menu.className).not.toContain('right-0');
  });

  it('navigates home after importing file', async () => {
    render(
      <MemoryRouter>
        <HamburgerMenu
          theme="dark"
          onExport={() => {}}
          onImport={async () => true}
        />
      </MemoryRouter>,
    );
    fireEvent.click(screen.getByLabelText('Open menu'));
    const input = document.querySelector(
      'input[type="file"]',
    ) as HTMLInputElement;
    const file = new File(['[]'], 'chars.json', { type: 'application/json' });
    fireEvent.change(input, { target: { files: [file] } });
    await Promise.resolve();
    expect(mockNavigate).toHaveBeenCalledWith('/');
  });
});
