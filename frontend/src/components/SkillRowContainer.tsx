import type { FC, ReactNode } from 'react';
import { Theme } from '@src/hooks/useTheme';
import { bgClasses, textClasses, skillLightBgClasses } from '@src/theme/styles';

interface Props {
  theme: Theme;
  children: ReactNode;
  light?: boolean;
}

const SkillRowContainer: FC<Props> = ({ theme, children, light }) => (
  <div
    className={`flex items-center justify-between border p-2 rounded-lg ${
      light ? skillLightBgClasses[theme] : bgClasses[theme]
    } ${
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
