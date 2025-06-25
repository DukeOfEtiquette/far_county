import { render, screen, cleanup } from '@testing-library/react';
import BaseStatList from './BaseStatList';
import { textClasses } from '../theme/styles';

afterEach(() => cleanup());

describe('BaseStatList', () => {
  it('renders stats list with tooltip', () => {
    const stats = { Grit: 30 };
    const bonuses = { Grit: 10 };
    render(<BaseStatList stats={stats} bonuses={bonuses} theme="dark" />);
    expect(screen.getByText('Base Stats')).toBeInTheDocument();
    const label = screen.getByText('Grit');
    expect(label.title).toBe('30% + 10% = 40%');
    expect(label.parentElement).toHaveTextContent('Grit: 40%');
  });

  it('renders stat with no bonus', () => {
    const stats = { Might: 20 };
    render(<BaseStatList stats={stats} theme="dark" />);
    const label = screen.getByText('Might');
    expect(label.title).toBe('20%');
    expect(label.parentElement).toHaveTextContent('Might: 20%');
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
