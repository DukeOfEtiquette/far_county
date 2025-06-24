import { render, screen, cleanup } from '@testing-library/react';
import ShoppingTable from './ShoppingTable';

afterEach(() => cleanup());

describe('ShoppingTable', () => {
  it('displays categories and items', () => {
    render(<ShoppingTable theme="dark" />);
    expect(screen.getByText('Combat Tools')).toBeInTheDocument();
    expect(screen.getByText('Hand Weapon, Bow')).toBeInTheDocument();
    expect(screen.getByText('Sundries')).toBeInTheDocument();
    expect(
      screen.getByText('Luxury Good (spyglass, fine clothes, etc.)'),
    ).toBeInTheDocument();
  });
});
