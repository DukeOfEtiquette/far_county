import { render, screen, cleanup } from '@testing-library/react';
import LoreList from './LoreList';
import { textClasses } from '../theme/styles';

afterEach(() => cleanup());

describe('LoreList', () => {
  it('renders lore items', () => {
    render(<LoreList lore={['Story']} theme="dark" />);
    expect(screen.getByText('Lore')).toBeInTheDocument();
    expect(screen.getByText('Story')).toBeInTheDocument();
  });

  it('shows None when empty', () => {
    render(<LoreList lore={[]} theme="dark" />);
    expect(screen.getByText('None')).toBeInTheDocument();
  });

  it('applies theme classes', () => {
    render(<LoreList lore={[]} theme="western" />);
    const heading = screen.getByText('Lore');
    expect(heading.className).toContain(textClasses.western);
  });
});
