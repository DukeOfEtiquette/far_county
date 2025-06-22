import type { FC } from 'react';
import { Theme } from '../hooks/useTheme';
import { textClasses } from '../theme/styles';

interface Props {
  lore: string[];
  theme: Theme;
}

const LoreList: FC<Props> = ({ lore, theme }) => (
  <div>
    <h3 className={`text-lg font-bold mt-4 ${textClasses[theme]}`}>Lore</h3>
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
