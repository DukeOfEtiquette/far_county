import type { FC } from 'react';
import { Theme } from '@src/hooks/useTheme';
import { textClasses, buttonClasses } from '@src/theme/styles';

interface Props {
  hp: number;
  wounds: number;
  damage: number;
  dodge: number;
  guard: number;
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
  onAddWound,
  onHealWound,
  onAddDamage,
  onHealDamage,
  theme,
}) => (
  <>
    <p className={textClasses[theme]}>
      HP: {hp - wounds - damage}/{hp} | Wounds: {wounds} | Damage: {damage} |
      Dodge: {dodge} | Guard: {guard}
    </p>
    <div className="flex flex-col sm:flex-row gap-4">
      <div className="flex items-center gap-2 border rounded px-2 py-1 w-fit">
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
      <div className="flex items-center gap-2 border rounded px-2 py-1 w-fit">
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
