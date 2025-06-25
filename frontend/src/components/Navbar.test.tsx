import { render, screen, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Navbar from './Navbar';
import { bgClasses, textClasses } from '../theme/styles';

afterEach(() => cleanup());

describe('Navbar', () => {
  it('renders all links', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <Navbar theme="dark" onLogoClick={() => {}} />
      </MemoryRouter>,
    );
    expect(screen.getAllByText('Far County').length).toBeGreaterThan(0);
    expect(screen.getByText('Create')).toBeInTheDocument();
    expect(screen.getByText('Classes')).toBeInTheDocument();
    expect(screen.getByText('Spells')).toBeInTheDocument();
    expect(screen.getByText('Rules')).toBeInTheDocument();
  });

  it('highlights Far County on root path', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <Navbar theme="dark" onLogoClick={() => {}} />
      </MemoryRouter>,
    );
    expect(screen.getByLabelText('Far County').className).toContain(
      'text-white',
    );
    expect(screen.getByText('Create').className).toContain('text-gold');
    expect(screen.getByText('Classes').className).toContain('text-gold');
    expect(screen.getByText('Spells').className).toContain('text-gold');
  });

  it('highlights Create on /create', () => {
    render(
      <MemoryRouter initialEntries={['/create']}>
        <Navbar theme="dark" onLogoClick={() => {}} />
      </MemoryRouter>,
    );
    expect(screen.getByText('Create').className).toContain('text-white');
    expect(screen.getByLabelText('Far County').className).toContain(
      'text-gold',
    );
    expect(screen.getByText('Classes').className).toContain('text-gold');
    expect(screen.getByText('Spells').className).toContain('text-gold');
  });

  it('applies theme classes', () => {
    render(
      <MemoryRouter>
        <Navbar theme="western" onLogoClick={() => {}} />
      </MemoryRouter>,
    );
    expect(screen.getByLabelText('Far County').className).toContain(
      textClasses.western,
    );
  });

  it('sets navigation role and aria labels', () => {
    render(
      <MemoryRouter>
        <Navbar theme="dark" onLogoClick={() => {}} />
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
        <Navbar theme="dark" onLogoClick={() => {}} />
      </MemoryRouter>,
    );
    const nav = screen.getByRole('navigation');
    expect(nav.className).toContain(bgClasses.dark);
    expect(nav.className).toContain('border-gray-700');
  });
});
