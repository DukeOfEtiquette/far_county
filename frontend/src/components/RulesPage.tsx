import type { FC } from 'react';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Theme } from '../hooks/useTheme';
import { textClasses } from '../theme/styles';
import { FAR_COUNTY_RULES, SHOPPING_LIST } from '../constants/farCountyRules';

interface Props {
  theme: Theme;
}

const RulesPage: FC<Props> = ({ theme }) => {
  const { hash } = useLocation();
  const rules = FAR_COUNTY_RULES.split('\n')
    .map((l) => l.trim())
    .filter((l) => l.length && !/^\d+$/.test(l));
  const shop = SHOPPING_LIST.split('\n')
    .map((l) => l.trim())
    .filter((l) => l.length && !/^\d+$/.test(l));

  const renderLine = (line: string, index: number) => {
    const headingPattern = /^[A-Z][A-Za-z ,'/&-]{2,40}$/;
    const bulletPattern =
      /^([\d]+[.)]|[\u2022\u2023\u25E6\u2043\u00B7\u2022]|[\uF0B0\u25AA\u25B8\u25CF]|[\u2022]||)/;
    if (headingPattern.test(line) && !line.endsWith(':')) {
      const id = line.toLowerCase().replace(/\s+/g, '-');
      return (
        <h3
          id={line === 'Spellcasting' ? 'spellcasting' : id}
          key={index}
          className={`text-lg font-semibold mt-4 ${textClasses[theme]}`}
        >
          {line}
        </h3>
      );
    }
    if (bulletPattern.test(line)) {
      const cleaned = line.replace(bulletPattern, '').trim();
      return (
        <p key={index} className={`ml-4 ${textClasses[theme]}`}>
          • {cleaned}
        </p>
      );
    }
    return (
      <p key={index} className={textClasses[theme]}>
        {line}
      </p>
    );
  };

  useEffect(() => {
    if (hash) {
      const id = hash.substring(1);
      const el = document.getElementById(id);
      el?.scrollIntoView();
    }
  }, [hash]);
  return (
    <div className="space-y-8">
      <section>
        <h2 className={`text-xl font-bold mb-2 ${textClasses[theme]}`}>
          Far County Rules
        </h2>
        {rules.map((line, i) => renderLine(line, i))}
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
        {shop.map((line, i) => renderLine(line, i))}
      </section>
    </div>
  );
};

export default RulesPage;
