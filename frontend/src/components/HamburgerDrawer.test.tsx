import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import React from 'react';
import HamburgerDrawer from './HamburgerDrawer';

defaultParams();
function defaultParams() {
  return {
    refEl: React.createRef<HTMLDivElement>(),
    fileRef: React.createRef<HTMLInputElement>(),
    onImport: jest.fn(),
    onExport: jest.fn(),
    onClose: jest.fn(),
    openFile: jest.fn(),
  };
}

describe('HamburgerDrawer', () => {
  it('renders links', () => {
    const props = defaultParams();
    render(
      <MemoryRouter>
        <HamburgerDrawer theme="dark" {...props} />
      </MemoryRouter>,
    );
    expect(screen.getByText('Far County')).toBeInTheDocument();
    expect(screen.getByText('Spells')).toBeInTheDocument();
  });

  it('calls handlers on interaction', () => {
    const props = defaultParams();
    render(
      <MemoryRouter>
        <HamburgerDrawer theme="dark" {...props} />
      </MemoryRouter>,
    );
    fireEvent.click(screen.getByLabelText('Close menu'));
    expect(props.onClose).toHaveBeenCalled();
    fireEvent.click(screen.getByText('Export'));
    expect(props.onExport).toHaveBeenCalled();
    fireEvent.click(screen.getByText('Import'));
    expect(props.openFile).toHaveBeenCalled();
  });

  it('closes when overlay clicked', () => {
    const props = defaultParams();
    render(
      <MemoryRouter>
        <HamburgerDrawer theme="dark" {...props} />
      </MemoryRouter>,
    );
    const overlay = document.querySelector('div.absolute') as HTMLElement;
    fireEvent.click(overlay);
    expect(props.onClose).toHaveBeenCalled();
  });
});
