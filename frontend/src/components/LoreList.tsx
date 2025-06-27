import type { FC } from 'react';
import { Theme } from '@src/hooks/useTheme';
import { textClasses } from '@src/theme/styles';

interface Props {
  lore: string[];
  theme: Theme;
}

const LoreList: FC<Props> = ({ lore, theme }) => (
  <div>
    {lore.length > 0 ? (
      <ul className={`list-disc list-inside ${textClasses[theme]}`}>
        {lore.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    ) : (
      <p className={textClasses[theme]}>None</p>
    )}
  </div>
);

export default LoreList;
