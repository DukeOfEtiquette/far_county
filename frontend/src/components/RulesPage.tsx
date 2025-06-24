import { useEffect, type FC } from 'react';
import { useLocation } from 'react-router-dom';
import { Theme } from '../hooks/useTheme';
import { textClasses } from '../theme/styles';
import { RULES_HTML } from '../constants/rulesHtml';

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
      className={`space-y-4 max-w-3xl mx-auto p-4 ${textClasses[theme]}`}
      dangerouslySetInnerHTML={{ __html: RULES_HTML }}
    />
  );
};

export default RulesPage;
