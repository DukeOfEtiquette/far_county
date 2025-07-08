import type { FC } from 'react';
import { Theme } from '@src/hooks/useTheme';
import { textClasses, buttonClasses, lightBgClasses } from '@src/theme/styles';

interface Props {
  hp: number;
  wounds: number;
  damage: number;
  dodge: number;
  guard: number;
  hpTip?: string;
  dodgeTip?: string;
  guardTip?: string;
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
  hpTip,
  dodgeTip,
  guardTip,
  onAddWound,
  onHealWound,
  onAddDamage,
  onHealDamage,
  theme,
}) => (
  <div className="space-y-2">
    <p className={`text-lg ${textClasses[theme]}`}>
      <span className="relative group cursor-pointer">
        Health Points: {hp - wounds - damage}/{hp}
        {hpTip && (
          <span
            role="tooltip"
            className="absolute left-0 bottom-full mb-1 hidden group-hover:block bg-gray-800 text-white text-sm rounded p-1 z-10 whitespace-nowrap"
          >
            {hpTip}
          </span>
        )}
      </span>
    </p>
    <p className={textClasses[theme]}>
      Wounds: {wounds} | Damage: {damage}
    </p>
    <p className={textClasses[theme]}>
      <span className="relative group cursor-pointer">
        Dodge: {dodge}
        {dodgeTip && (
          <span
            role="tooltip"
            className="absolute left-0 bottom-full mb-1 hidden group-hover:block bg-gray-800 text-white text-sm rounded p-1 z-10 whitespace-nowrap"
          >
            {dodgeTip}
          </span>
        )}
      </span>{' '}
      |{' '}
      <span className="relative group cursor-pointer">
        Guard: {guard}
        {guardTip && (
          <span
            role="tooltip"
            className="absolute left-0 bottom-full mb-1 hidden group-hover:block bg-gray-800 text-white text-sm rounded p-1 z-10 whitespace-nowrap"
          >
            {guardTip}
          </span>
        )}
      </span>
    </p>
    <div className="flex flex-col sm:flex-row gap-4">
      <div
        className={`flex items-center gap-2 rounded px-2 py-1 w-fit ${lightBgClasses[theme]}`}
      >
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
      <div
        className={`flex items-center gap-2 rounded px-2 py-1 w-fit ${lightBgClasses[theme]}`}
      >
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
  </div>
);

export default WoundDamageControls;
