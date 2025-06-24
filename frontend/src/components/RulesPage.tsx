import type { FC } from 'react';
import { Theme } from '../hooks/useTheme';
import { textClasses } from '../theme/styles';
import SpellTable from './SpellTable';
import { FAR_COUNTY_RULES, SHOPPING_LIST } from '../constants/farCountyRules';

interface Props {
  theme: Theme;
}

const RulesPage: FC<Props> = ({ theme }) => {
  const rules = FAR_COUNTY_RULES.split('\n').filter((l) => l.trim().length);
  const shop = SHOPPING_LIST.split('\n').filter((l) => l.trim().length);
  return (
    <div className="space-y-8">
      <section>
        <h2 className={`text-xl font-bold mb-2 ${textClasses[theme]}`}>
          Far County Rules
        </h2>
        {rules.map((line, i) => (
          <p key={i} className={textClasses[theme]}>
            {line}
          </p>
        ))}
      </section>
      <section>
        <h2 className={`text-xl font-bold mb-2 ${textClasses[theme]}`}>
          Character Sheet
        </h2>
        <a
          href="/pdfs/charsheet.pdf"
          className={`underline ${textClasses[theme]}`}
        >
          Download PDF
        </a>
      </section>
      <section>
        <h2 className={`text-xl font-bold mb-2 ${textClasses[theme]}`}>
          Shopping List
        </h2>
        {shop.map((line, i) => (
          <p key={i} className={textClasses[theme]}>
            {line}
          </p>
        ))}
      </section>
      <section>
        <h2 className={`text-xl font-bold mb-2 ${textClasses[theme]}`}>
          Spells
        </h2>
        <SpellTable theme={theme} />
      </section>
    </div>
  );
};

export default RulesPage;
