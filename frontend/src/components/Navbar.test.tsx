import '@testing-library/jest-dom';
import { render, screen, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Navbar from './Navbar';
import { textClasses } from '../theme/styles';

afterEach(() => cleanup());

describe('Navbar', () => {
  it('renders all links', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <Navbar theme="dark" />
      </MemoryRouter>,
    );
    expect(screen.getByText('Characters')).toBeInTheDocument();
    expect(screen.getByText('Create')).toBeInTheDocument();
    expect(screen.getByText('Classes')).toBeInTheDocument();
    expect(screen.getByText('Rules')).toBeInTheDocument();
  });

  it('highlights Characters on root path', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <Navbar theme="dark" />
      </MemoryRouter>,
    );
    expect(screen.getByText('Characters').className).toContain('text-white');
    expect(screen.getByText('Create').className).toContain('text-gold');
    expect(screen.getByText('Classes').className).toContain('text-gold');
  });

  it('highlights Create on /create', () => {
    render(
      <MemoryRouter initialEntries={['/create']}>
        <Navbar theme="dark" />
      </MemoryRouter>,
    );
    expect(screen.getByText('Create').className).toContain('text-white');
    expect(screen.getByText('Characters').className).toContain('text-gold');
    expect(screen.getByText('Classes').className).toContain('text-gold');
  });

  it('applies theme classes', () => {
    render(
      <MemoryRouter>
        <Navbar theme="western" />
      </MemoryRouter>,
    );
    expect(screen.getByText('Characters').className).toContain(
      textClasses.western,
    );
  });
});
