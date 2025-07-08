import type { FC } from 'react';
import { classes } from '@src/constants/defaultData';
import ImprovementList from './ImprovementList';
import SpellList from './SpellList';
import { Theme } from '@src/hooks/useTheme';
import { classCardClasses } from '@src/theme/components';

interface Props {
  theme: Theme;
}

const ClassesPage: FC<Props> = ({ theme }) => (
  <div className="space-y-8">
    {classes.map((cls) => (
      <section
        key={cls.name}
        className={`space-y-2 p-4 border rounded-lg ${classCardClasses[theme]}`}
      >
        <h2 className="text-xl font-bold">{cls.name}</h2>
        <ImprovementList improvements={cls.improvements} theme={theme} />
        <SpellList spells={cls.spells} theme={theme} />
      </section>
    ))}
  </div>
);

export default ClassesPage;
