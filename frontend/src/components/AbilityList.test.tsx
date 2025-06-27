import { render, screen, cleanup } from '@testing-library/react';
import AbilityList from './AbilityList';
import type { Ability } from '@src/types';
import { textClasses } from '@src/theme/styles';

afterEach(() => cleanup());

describe('AbilityList', () => {
  it('renders a list of abilities', () => {
    const abilities: Ability[] = [{ name: 'Test', description: 'Desc' }];
    render(<AbilityList abilities={abilities} theme="dark" />);
    expect(screen.getByText('Abilities')).toBeInTheDocument();
    expect(screen.getByText('Test')).toBeInTheDocument();
    expect(screen.getByText(/Desc/)).toBeInTheDocument();
  });

  it('shows None when empty', () => {
    render(<AbilityList abilities={[]} theme="dark" />);
    expect(screen.getByText('None')).toBeInTheDocument();
  });

  it('applies theme classes', () => {
    render(<AbilityList abilities={[]} theme="western" />);
    const heading = screen.getByText('Abilities');
    expect(heading.className).toContain(textClasses.western);
  });
});
