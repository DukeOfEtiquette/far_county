import type { FC } from 'react';
import { Theme } from '@src/hooks/useTheme';
import { textClasses } from '@src/theme/styles';

interface Props {
  theme: Theme;
}

const NotFoundPage: FC<Props> = ({ theme }) => (
  <div className="space-y-2">
    <h2 className={`text-xl font-bold ${textClasses[theme]}`}>
      Page Not Found
    </h2>
    <p className={textClasses[theme]}>Sorry, this page does not exist.</p>
  </div>
);

export default NotFoundPage;
