import { useEffect, type FC } from 'react';
import { useLocation } from 'react-router-dom';
import RulesContent from './molecules/RulesContent';
import { Theme } from '@src/hooks/useTheme';
import { textClasses } from '@src/theme/styles';

interface Props {
  theme: Theme;
}

const RulesPage: FC<Props> = ({ theme }) => {
  const location = useLocation();
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.substring(1);
      document.getElementById(id)?.scrollIntoView();
    }
  }, [location]);

  return (
    <div
      className={`max-w-3xl mx-auto p-8 space-y-6 font-serif ${textClasses[theme]}`}
    >
      <RulesContent />
    </div>
  );
};

export default RulesPage;
