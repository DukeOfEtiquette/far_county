import type { FC } from 'react';
import { Theme } from '../hooks/useTheme';
import { textClasses } from '../theme/styles';
import SpellTable from './SpellTable';
import { FAR_COUNTY_RULES, SHOPPING_LIST } from '../constants/farCountyRules';

interface Props {
  theme: Theme;
}

const RulesPage: FC<Props> = ({ theme }) => {
  const formatRules = (text: string) => {
    const lines = text.split('\n');
    const elements: JSX.Element[] = [];
    let listItems: JSX.Element[] = [];

    const flushList = (idx: number) => {
      if (!listItems.length) return;
      elements.push(
        <ul key={`list-${idx}`} className="list-disc ml-5 space-y-1">
          {listItems}
        </ul>,
      );
      listItems = [];
    };

    lines.forEach((line, idx) => {
      const trimmed = line.trim();
      if (!trimmed) {
        flushList(idx);
        return;
      }

      const bulletRegex = /^(\u2022|•|||\d+[.)])/;
      const headerRegex =
        /^([A-Z][A-Z\s']{2,30}|([A-Z][a-z]+(?:\s+[A-Z][a-z]+){0,3}))$/;

      if (headerRegex.test(trimmed)) {
        flushList(idx);
        elements.push(
          <h3
            key={`h-${idx}`}
            className={`text-lg font-bold mt-4 ${textClasses[theme]}`}
          >
            {trimmed}
          </h3>,
        );
        return;
      }

      if (bulletRegex.test(trimmed)) {
        const text = trimmed.replace(bulletRegex, '').trim();
        listItems.push(
          <li key={`li-${idx}`} className={textClasses[theme]}>
            {text}
          </li>,
        );
        return;
      }

      flushList(idx);
      elements.push(
        <p key={`p-${idx}`} className={textClasses[theme]}>
          {trimmed}
        </p>,
      );
    });

    flushList(lines.length);
    return elements;
  };

  const rules = formatRules(FAR_COUNTY_RULES);
  const shop = SHOPPING_LIST.split('\n').filter((l) => l.trim().length);

  return (
    <div className="space-y-8">
      <section>
        <h2 className={`text-xl font-bold mb-2 ${textClasses[theme]}`}>
          Far County Rules
        </h2>
        {rules}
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
