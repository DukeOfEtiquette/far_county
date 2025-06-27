import { render, screen, cleanup } from '@testing-library/react';
import SpellList from './SpellList';
import { textClasses } from '@src/theme/styles';

afterEach(() => cleanup());

describe('SpellList', () => {
  it('renders a list of spells', () => {
    render(<SpellList spells={['Acid Spray']} theme="dark" />);
    expect(screen.getByText('Spells')).toBeInTheDocument();
    expect(screen.getByText(/Acid Spray/)).toBeInTheDocument();
  });

  it('shows None when empty', () => {
    render(<SpellList spells={[]} theme="dark" />);
    expect(screen.getByText('None')).toBeInTheDocument();
  });

  it('applies theme classes', () => {
    render(<SpellList spells={[]} theme="western" />);
    expect(screen.getByText('Spells').className).toContain(textClasses.western);
  });
});
