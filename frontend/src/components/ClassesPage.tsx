import React from 'react';
import { classes } from '../constants/defaultData';
import AbilityList from './AbilityList';
import SpellList from './SpellList';
import { Theme } from '../hooks/useTheme';

interface Props {
  theme: Theme;
}
const themeClasses: Record<Theme, string> = {
  dark: 'bg-gray-800 text-white border-gray-700',
  western: 'bg-charred text-amberlite border-bronze',
  light: 'bg-white text-gray-900 border-gray-300',
};

const ClassesPage: React.FC<Props> = ({ theme }) => (
  <div className="space-y-8">
    {classes.map((cls) => (
      <section
        key={cls.name}
        className={`space-y-2 p-4 border rounded-lg ${themeClasses[theme]}`}
      >
        <h2 className="text-xl font-bold">{cls.name}</h2>
        <AbilityList abilities={cls.abilities} theme={theme} />
        <SpellList spells={cls.spells} theme={theme} />
      </section>
    ))}
  </div>
);

export default ClassesPage;
