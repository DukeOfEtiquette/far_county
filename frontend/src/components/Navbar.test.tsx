const mockNavigate = jest.fn();

jest.mock('react-router-dom', () => {
  const actual = jest.requireActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

import {
  render,
  screen,
  cleanup,
  within,
  fireEvent,
} from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Navbar from './Navbar';
import { bgClasses, textClasses } from '../theme/styles';

afterEach(() => {
  cleanup();
  mockNavigate.mockReset();
});

describe('Navbar', () => {
  it('renders all links', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <Navbar
          theme="dark"
          onClick={() => {}}
          onExport={() => {}}
          onImport={async () => true}
        />
      </MemoryRouter>,
    );
    expect(screen.getByText('Far County')).toBeInTheDocument();
    expect(screen.getByText('Create')).toBeInTheDocument();
    expect(screen.getByText('Classes')).toBeInTheDocument();
    expect(screen.getByText('Spells')).toBeInTheDocument();
    expect(screen.getByText('Rules')).toBeInTheDocument();
    expect(screen.getByText('Export')).toBeInTheDocument();
    expect(screen.getByText('Import')).toBeInTheDocument();
  });

  it('highlights Far County on root path', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <Navbar
          theme="dark"
          onClick={() => {}}
          onExport={() => {}}
          onImport={async () => true}
        />
      </MemoryRouter>,
    );
    expect(screen.getByText('Far County').className).toContain('text-white');
    expect(screen.getByText('Create').className).toContain('text-gold');
    expect(screen.getByText('Classes').className).toContain('text-gold');
    expect(screen.getByText('Spells').className).toContain('text-gold');
  });

  it('highlights Create on /create', () => {
    render(
      <MemoryRouter initialEntries={['/create']}>
        <Navbar
          theme="dark"
          onClick={() => {}}
          onExport={() => {}}
          onImport={async () => true}
        />
      </MemoryRouter>,
    );
    expect(screen.getByText('Create').className).toContain('text-white');
    expect(screen.getByText('Far County').className).toContain('text-gold');
    expect(screen.getByText('Classes').className).toContain('text-gold');
    expect(screen.getByText('Spells').className).toContain('text-gold');
  });

  it('applies theme classes', () => {
    render(
      <MemoryRouter>
        <Navbar
          theme="western"
          onClick={() => {}}
          onExport={() => {}}
          onImport={async () => true}
        />
      </MemoryRouter>,
    );
    expect(screen.getByText('Far County').className).toContain(
      textClasses.western,
    );
  });

  it('sets navigation role and aria labels', () => {
    render(
      <MemoryRouter>
        <Navbar
          theme="dark"
          onClick={() => {}}
          onExport={() => {}}
          onImport={async () => true}
        />
      </MemoryRouter>,
    );
    expect(screen.getByRole('navigation')).toBeInTheDocument();
    expect(screen.getByLabelText('Far County')).toBeInTheDocument();
    expect(screen.getByLabelText('Create')).toBeInTheDocument();
    expect(screen.getByLabelText('Spells')).toBeInTheDocument();
  });

  it('applies background and border', () => {
    render(
      <MemoryRouter>
        <Navbar
          theme="dark"
          onClick={() => {}}
          onExport={() => {}}
          onImport={async () => true}
        />
      </MemoryRouter>,
    );
    const nav = screen.getByRole('navigation');
    expect(nav.className).toContain(bgClasses.dark);
    expect(nav.className).toContain('border-gray-700');
  });

  it('applies responsive container styles', () => {
    render(
      <MemoryRouter>
        <Navbar
          theme="dark"
          onClick={() => {}}
          onExport={() => {}}
          onImport={async () => true}
        />
      </MemoryRouter>,
    );
    const wrapper = document.querySelector('div.fixed');
    expect(wrapper?.className).toContain('md:bg-transparent');
    expect(wrapper?.className).toContain('md:border-none');
  });

  it('right aligns the logo on desktop', () => {
    render(
      <MemoryRouter>
        <Navbar
          theme="dark"
          onClick={() => {}}
          onExport={() => {}}
          onImport={async () => true}
        />
      </MemoryRouter>,
    );
    const nav = screen.getByRole('navigation');
    const toggle = within(nav).getByLabelText('Toggle theme');
    expect(toggle.className).toContain('md:ml-auto');
  });

  it('navigates home after importing file', async () => {
    render(
      <MemoryRouter>
        <Navbar
          theme="dark"
          onClick={() => {}}
          onExport={() => {}}
          onImport={async () => true}
        />
      </MemoryRouter>,
    );
    const input = document.querySelector(
      'input[type="file"]',
    ) as HTMLInputElement;
    const file = new File(['[]'], 'chars.json', { type: 'application/json' });
    fireEvent.change(input, { target: { files: [file] } });
    await Promise.resolve();
    expect(mockNavigate).toHaveBeenCalledWith('/');
  });
});
