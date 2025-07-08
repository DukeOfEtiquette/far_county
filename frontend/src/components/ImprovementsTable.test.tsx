import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import ImprovementsTable from './ImprovementsTable';
import { bgClasses, textClasses } from '@src/theme/styles';

afterEach(() => cleanup());

describe('ImprovementsTable', () => {
  it('filters improvements by search', () => {
    render(<ImprovementsTable theme="dark" />);
    const input = screen.getByPlaceholderText('Filter improvements');
    fireEvent.change(input, { target: { value: 'cheat' } });
    expect(screen.getByText('Cheat Death')).toBeInTheDocument();
  });

  it('sort button toggles order', () => {
    render(<ImprovementsTable theme="dark" />);
    const btn = screen.getByRole('button');
    const getFirst = () =>
      screen.getAllByRole('row')[1].querySelector('td')?.textContent;
    const firstAsc = getFirst();
    fireEvent.click(btn);
    const firstDesc = getFirst();
    if (screen.getAllByRole('row').length > 2) {
      expect(firstDesc).not.toEqual(firstAsc);
    } else {
      expect(firstDesc).toEqual(firstAsc);
    }
    fireEvent.click(btn);
    expect(getFirst()).toEqual(firstAsc);
  });

  it('applies theme classes', () => {
    render(<ImprovementsTable theme="western" />);
    const input = screen.getByPlaceholderText('Filter improvements');
    expect(input.className).toContain(bgClasses.western);
    expect(input.className).toContain(textClasses.western);
    const table = screen.getByRole('table');
    expect(table.className).toContain(textClasses.western);
  });
});
