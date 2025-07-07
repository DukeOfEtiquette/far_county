import type { FC } from 'react';
import { Theme } from '@src/hooks/useTheme';
import { textClasses, buttonClasses } from '@src/theme/styles';
import StatValue from './atoms/StatValue';

interface Props {
  hp: number;
  wounds: number;
  damage: number;
  dodge: number;
  guard: number;
  gritBonus: number;
  agilityBonus: number;
  brawlingBonus: number;
  onAddWound: () => void;
  onHealWound: () => void;
  onAddDamage: () => void;
  onHealDamage: () => void;
  theme: Theme;
}

const WoundDamageControls: FC<Props> = ({
  hp,
  wounds,
  damage,
  dodge,
  guard,
  gritBonus,
  agilityBonus,
  brawlingBonus,
  onAddWound,
  onHealWound,
  onAddDamage,
  onHealDamage,
  theme,
}) => (
  <>
    <p className={textClasses[theme]}>
      HP: {hp - wounds - damage}/
      <StatValue value={hp} base={8} bonus={gritBonus} /> | Wounds: {wounds} |
      Damage: {damage} | Dodge:{' '}
      <StatValue value={dodge} base={0} bonus={agilityBonus} /> | Guard:{' '}
      <StatValue value={guard} base={0} bonus={brawlingBonus} />
    </p>
    <div className="flex flex-col sm:flex-row gap-4">
      <div className="flex items-center gap-2 border rounded px-2 py-1">
        <button
          onClick={onHealWound}
          className={`px-2 py-1 rounded ${buttonClasses[theme]}`}
        >
          -
        </button>
        <span className={textClasses[theme]}>Wound</span>
        <button
          onClick={onAddWound}
          className={`px-2 py-1 rounded ${buttonClasses[theme]}`}
        >
          +
        </button>
      </div>
      <div className="flex items-center gap-2 border rounded px-2 py-1">
        <button
          onClick={onHealDamage}
          className={`px-2 py-1 rounded ${buttonClasses[theme]}`}
        >
          -
        </button>
        <span className={textClasses[theme]}>Damage</span>
        <button
          onClick={onAddDamage}
          className={`px-2 py-1 rounded ${buttonClasses[theme]}`}
        >
          +
        </button>
      </div>
    </div>
  </>
);

export default WoundDamageControls;
