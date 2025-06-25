import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import AbilitiesTable from './AbilitiesTable';
import { bgClasses, textClasses } from '../theme/styles';

afterEach(() => cleanup());

describe('AbilitiesTable', () => {
  it('filters abilities by prefix', () => {
    render(<AbilitiesTable theme="dark" />);
    const input = screen.getByPlaceholderText('Filter abilities');

    fireEvent.change(input, { target: { value: 'che' } });
    expect(screen.getByText('Cheat Death')).toBeInTheDocument();
  });

  it('sort button toggles label', () => {
    render(<AbilitiesTable theme="dark" />);
    const btn = screen.getByRole('button');
    expect(btn.textContent).toBe('A-Z');
    fireEvent.click(btn);
    expect(btn.textContent).toBe('Z-A');
    fireEvent.click(btn);
    expect(btn.textContent).toBe('A-Z');
  });

  it('applies theme classes', () => {
    render(<AbilitiesTable theme="western" />);
    const input = screen.getByPlaceholderText('Filter abilities');
    expect(input.className).toContain(bgClasses.western);
    expect(input.className).toContain(textClasses.western);
    const table = screen.getByRole('table');
    expect(table.className).toContain(textClasses.western);
  });
});
