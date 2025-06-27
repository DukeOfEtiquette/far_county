import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import NavbarLinks from './NavbarLinks';

describe('NavbarLinks', () => {
  it('renders nav links and buttons', () => {
    render(
      <MemoryRouter>
        <NavbarLinks
          theme="dark"
          onClick={() => {}}
          onExport={() => {}}
          onImport={() => {}}
        />
      </MemoryRouter>,
    );
    expect(screen.getByText('Far County')).toBeInTheDocument();
    expect(screen.getByText('Create')).toBeInTheDocument();
    expect(screen.getByText('Export')).toBeInTheDocument();
    expect(screen.getByText('Import')).toBeInTheDocument();
  });
});
