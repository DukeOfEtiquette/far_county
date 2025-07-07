import { render, screen } from '@testing-library/react';
import WeaponBonuses from './WeaponBonuses';
import { textClasses } from '@src/theme/styles';
import { WEAPON_PROFILES } from '@src/constants/weaponProfiles';

test('renders all weapon profiles', () => {
  render(<WeaponBonuses theme="dark" />);
  WEAPON_PROFILES.forEach((wp) => {
    expect(screen.getByText(wp.name)).toBeInTheDocument();
  });
});

test('applies theme classes', () => {
  render(<WeaponBonuses theme="western" />);
  expect(screen.getByText('Weapon Bonuses').className).toContain(
    textClasses.western,
  );
});
