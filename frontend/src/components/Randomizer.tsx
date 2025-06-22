import React from 'react';
import { Theme } from '../hooks/useTheme';

interface Props {
  onRandom: () => void;
  onCreate: () => void;
  theme: Theme;
}

const buttonClasses: Record<Theme, string> = {
  dark: 'bg-gray-700 text-white',
  western: 'bg-bronze text-amberlite',
  light: 'bg-gray-200 text-gray-900',
};

const Randomizer: React.FC<Props> = ({ onRandom, onCreate, theme }) => (
  <div className="flex space-x-2">
    <button
      onClick={onRandom}
      className={`px-4 py-2 rounded ${buttonClasses[theme]}`}
    >
      Random
    </button>
    <button
      onClick={onCreate}
      className="px-4 py-2 bg-gold-500 rounded text-charred font-bold"
    >
      Create
    </button>
  </div>
);

export default Randomizer;
