import { render, screen, cleanup } from '@testing-library/react';
import BaseStatList from './BaseStatList';
import { textClasses } from '../theme/styles';

afterEach(() => cleanup());

describe('BaseStatList', () => {
  it('renders stats with breakdown', () => {
    const stats = { Grit: 30 };
    const bonuses = { Grit: 10 };
    render(<BaseStatList stats={stats} bonuses={bonuses} theme="dark" />);
    expect(screen.getByText('Base Stats')).toBeInTheDocument();
    expect(screen.getByText('Grit: 40%')).toBeInTheDocument();
    expect(screen.getByText('30% + 10% = 40%')).toBeInTheDocument();
  });

  it('shows formula without bonus', () => {
    const stats = { Grit: 30 };
    render(<BaseStatList stats={stats} theme="dark" />);
    expect(screen.getByText('Grit: 30%')).toBeInTheDocument();
    expect(screen.getByText(/^30%$/)).toBeInTheDocument();
  });

  it('shows None when empty', () => {
    render(<BaseStatList stats={{}} theme="dark" />);
    expect(screen.getByText('None')).toBeInTheDocument();
  });

  it('applies theme classes', () => {
    render(<BaseStatList stats={{}} theme="western" />);
    const heading = screen.getByText('Base Stats');
    expect(heading.className).toContain(textClasses.western);
  });
});
