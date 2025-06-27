import type { FC } from 'react';
import { Link } from 'react-router-dom';
import SpellTable from './SpellTable';
import { Theme } from '@src/hooks/useTheme';
import { textClasses } from '@src/theme/styles';

interface Props {
  theme: Theme;
}

const SpellsPage: FC<Props> = ({ theme }) => (
  <div className="space-y-2">
    <h2 className={`text-xl font-bold mb-2 ${textClasses[theme]}`}>Spells</h2>
    <p className={textClasses[theme]}>
      Refer to the{' '}
      <Link to="/rules#spellcasting" className="underline">
        spellcasting rules
      </Link>{' '}
      for more information.
    </p>
    <SpellTable theme={theme} />
  </div>
);

export default SpellsPage;
