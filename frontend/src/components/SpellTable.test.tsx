import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import SpellTable from './SpellTable';
import { bgClasses, textClasses } from '@src/theme/styles';

afterEach(() => cleanup());

describe('SpellTable', () => {
  it('filters spells using prefix matching', () => {
    render(<SpellTable theme="dark" />);
    const input = screen.getByPlaceholderText('Filter spells');

    fireEvent.change(input, { target: { value: 'or' } });
    expect(screen.getByText('Oracle')).toBeInTheDocument();
    expect(screen.queryByText('Anthropomorphize')).toBeNull();

    fireEvent.change(input, { target: { value: 'bl' } });
    expect(screen.getByText('Arcane Blast')).toBeInTheDocument();
    expect(screen.getByText('Black Speech')).toBeInTheDocument();
    expect(screen.getByText('Demonic Blessing')).toBeInTheDocument();
  });

  it('sort button toggles order', () => {
    render(<SpellTable theme="dark" />);
    const btn = screen.getByRole('button');
    const getFirst = () =>
      screen.getAllByRole('row')[1].querySelector('td')?.textContent;
    const firstAsc = getFirst();
    fireEvent.click(btn);
    const firstDesc = getFirst();
    expect(firstDesc).not.toEqual(firstAsc);
    expect(btn.textContent).toBe('Z-A');
    fireEvent.click(btn);
    expect(getFirst()).toEqual(firstAsc);
    expect(btn.textContent).toBe('A-Z');
  });

  it('applies theme classes', () => {
    render(<SpellTable theme="western" />);
    const input = screen.getByPlaceholderText('Filter spells');
    expect(input.className).toContain(bgClasses.western);
    expect(input.className).toContain(textClasses.western);
    const table = screen.getByRole('table');
    expect(table.className).toContain(textClasses.western);
  });
});
