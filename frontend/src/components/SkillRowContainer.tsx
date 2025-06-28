import type { FC, ReactNode } from 'react';
import { Theme } from '@src/hooks/useTheme';
import { bgClasses, textClasses } from '@src/theme/styles';

interface Props {
  theme: Theme;
  children: ReactNode;
}

const SkillRowContainer: FC<Props> = ({ theme, children }) => (
  <div
    className={`flex items-center justify-between border p-2 rounded-lg ${bgClasses[theme]} ${
      theme === 'dark'
        ? 'border-gray-700'
        : theme === 'western'
          ? 'border-bronze'
          : 'border-gray-300'
    } ${textClasses[theme]}`}
  >
    {children}
  </div>
);

export default SkillRowContainer;
