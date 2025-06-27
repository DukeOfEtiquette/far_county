import { render, screen, cleanup } from '@testing-library/react';
import BaseStatList from './BaseStatList';
import { textClasses } from '@src/theme/styles';
import { baseCharacter } from './testUtils/testData';

afterEach(() => cleanup());

describe('BaseStatList', () => {
  it('renders stats list with tooltip', () => {
    render(<BaseStatList character={baseCharacter} theme="dark" />);
    expect(screen.getByText('Base Stats')).toBeInTheDocument();
    expect(screen.getByText('Stealth: 30%')).toBeInTheDocument();
    const tip = screen.getAllByRole('tooltip')[0];
    expect(tip.textContent).toBe('30');
  });

  it('shows formula when bonuses apply', () => {
    const character = {
      ...baseCharacter,
      class: {
        ...baseCharacter.class,
        skillBonuses: { Stealth: 10 },
      },
      skills: [
        { ...baseCharacter.skills[0], rating: 40 },
        baseCharacter.skills[1],
      ],
    };
    render(<BaseStatList character={character} theme="dark" />);
    const tip = screen.getAllByRole('tooltip')[0];
    expect(tip.textContent).toBe('30 + 10 = 40');
  });

  it('shows None when empty', () => {
    const c = { ...baseCharacter, baseStats: {}, skills: [] };
    render(<BaseStatList character={c} theme="dark" />);
    expect(screen.getByText('None')).toBeInTheDocument();
  });

  it('applies theme classes', () => {
    render(<BaseStatList character={baseCharacter} theme="western" />);
    const heading = screen.getByText('Base Stats');
    expect(heading.className).toContain(textClasses.western);
  });
});
