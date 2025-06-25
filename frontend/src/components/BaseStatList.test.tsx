import { render, screen, cleanup } from '@testing-library/react';
import BaseStatList from './BaseStatList';
import { textClasses } from '../theme/styles';

afterEach(() => cleanup());

describe('BaseStatList', () => {
  it('renders stats list with bonus tooltip', () => {
    const stats = { Grit: 30 };
    const bonuses = { Grit: 10 };
    render(<BaseStatList baseStats={stats} bonuses={bonuses} theme="dark" />);
    expect(screen.getByText('Base Stats')).toBeInTheDocument();
    const item = screen.getByText('Grit: 40%');
    expect(item).toBeInTheDocument();
    expect(item).toHaveAttribute('title', '30 + 10 = 40');
  });

  it('shows None when empty', () => {
    render(<BaseStatList baseStats={{}} theme="dark" />);
    expect(screen.getByText('None')).toBeInTheDocument();
  });

  it('applies theme classes', () => {
    render(<BaseStatList baseStats={{}} theme="western" />);
    const heading = screen.getByText('Base Stats');
    expect(heading.className).toContain(textClasses.western);
  });

  it('renders tooltip when no bonus', () => {
    const stats = { Luck: 20 };
    render(<BaseStatList baseStats={stats} theme="dark" />);
    const item = screen.getByText('Luck: 20%');
    expect(item).toHaveAttribute('title', '20');
  });
});
