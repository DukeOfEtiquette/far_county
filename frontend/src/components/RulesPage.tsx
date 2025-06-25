import { useEffect, type FC } from 'react';
import { useLocation } from 'react-router-dom';
import { Theme } from '../hooks/useTheme';
import { textClasses } from '../theme/styles';
import rulesMd from '../../far_county_rules.md?raw';
import { parseRules } from '../utils/parseRules';
import { renderSection } from '../utils/renderRules';

interface Props {
  theme: Theme;
}

const data = parseRules(rulesMd);

const RulesPage: FC<Props> = ({ theme }) => {
  const location = useLocation();
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.substring(1);
      const el = document.getElementById(id);
      el?.scrollIntoView();
    }
  }, [location]);

  return (
    <div
      className={`max-w-3xl mx-auto p-8 space-y-6 font-serif ${textClasses[theme]}`}
    >
      <h1 className="text-3xl font-display uppercase text-center">
        {data.title}
      </h1>
      <p className="text-center">
        <em>{data.author}</em>
        <br />
        Version&nbsp;{data.version}
      </p>
      {data.sections.map((section) => (
        <section key={section.name}>
          <h2
            id={section.name.toLowerCase().replace(/\s+/g, '-')}
            className="text-2xl font-bold border-b-2 inline-block pb-1"
          >
            {section.name}
          </h2>
          {renderSection(section)}
        </section>
      ))}
    </div>
  );
};

export default RulesPage;
