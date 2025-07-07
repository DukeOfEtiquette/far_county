import type { FC } from 'react';
import { WEAPON_PROFILES } from '@src/constants/weaponProfiles';
import { Theme } from '@src/hooks/useTheme';
import { textClasses } from '@src/theme/styles';
import type { RangeBonus } from '@src/types';

interface Props {
  theme: Theme;
}

const formatBonus = (b: RangeBonus) =>
  b === '-' ? '-' : `${b >= 0 ? '+' : ''}${b}`;

const WeaponBonuses: FC<Props> = ({ theme }) => (
  <div className="space-y-2" data-testid="weapon-bonuses">
    <h3 className={`font-bold ${textClasses[theme]}`}>Weapon Bonuses</h3>
    <table className="w-full border-collapse text-sm">
      <thead>
        <tr>
          <th className="border p-2">Weapon</th>
          <th className="border p-2">Point Blank</th>
          <th className="border p-2">Close</th>
          <th className="border p-2">Distant</th>
        </tr>
      </thead>
      <tbody>
        {WEAPON_PROFILES.map((wp) => (
          <tr key={wp.name}>
            <td className="border p-2">{wp.name}</td>
            <td className="border p-2">{formatBonus(wp.pointBlank)}</td>
            <td className="border p-2">{formatBonus(wp.close)}</td>
            <td className="border p-2">{formatBonus(wp.distant)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default WeaponBonuses;
