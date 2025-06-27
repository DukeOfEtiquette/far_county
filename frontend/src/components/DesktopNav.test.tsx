import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import DesktopNav from './DesktopNav';
import { bgClasses } from '@src/theme/styles';

test('renders navigation links and buttons', () => {
  render(
    <MemoryRouter>
      <DesktopNav
        theme="dark"
        onClick={() => {}}
        onExport={() => {}}
        onImport={() => {}}
      />
    </MemoryRouter>,
  );
  expect(screen.getByLabelText('Far County')).toBeInTheDocument();
  expect(screen.getByLabelText('Create')).toBeInTheDocument();
  expect(screen.getByLabelText('Import characters')).toBeInTheDocument();
});

test('calls onImport when import clicked', () => {
  const onImport = jest.fn();
  render(
    <MemoryRouter>
      <DesktopNav
        theme="dark"
        onClick={() => {}}
        onExport={() => {}}
        onImport={onImport}
      />
    </MemoryRouter>,
  );
  fireEvent.click(screen.getByText('Import'));
  expect(onImport).toHaveBeenCalled();
});

test('applies theme classes', () => {
  render(
    <MemoryRouter>
      <DesktopNav
        theme="western"
        onClick={() => {}}
        onExport={() => {}}
        onImport={() => {}}
      />
    </MemoryRouter>,
  );
  const nav = screen.getByRole('navigation');
  expect(nav.className).toContain(bgClasses.western);
});
