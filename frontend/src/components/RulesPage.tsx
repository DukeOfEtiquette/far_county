import type { FC } from 'react';
import { Theme } from '../hooks/useTheme';
import { textClasses } from '../theme/styles';
import SpellTable from './SpellTable';
import { FAR_COUNTY_RULES, SHOPPING_LIST } from '../constants/farCountyRules';

interface Props {
  theme: Theme;
}

const bulletRegex = /^([•\u2022\u2023\u25E6\u2043\u2219]|[-–]|\d+[).])/;

function formatRules(text: string, theme: Theme) {
  const lines = text.split('\n');
  const elements: JSX.Element[] = [];
  let list: string[] = [];

  const flushList = () => {
    if (list.length) {
      elements.push(
        <ul
          key={`list-${elements.length}`}
          className={`list-disc pl-6 space-y-1 ${textClasses[theme]}`}
        >
          {list.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>,
      );
      list = [];
    }
  };

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) {
      flushList();
      continue;
    }

    if (bulletRegex.test(trimmed)) {
      list.push(trimmed.replace(bulletRegex, '').trim());
      continue;
    }

    flushList();

    if (/^[A-Z][A-Z\s]{2,}$/.test(trimmed) && trimmed.length < 40) {
      elements.push(
        <h3
          key={`h3-${elements.length}`}
          className={`mt-4 text-lg font-semibold ${textClasses[theme]}`}
        >
          {trimmed}
        </h3>,
      );
    } else {
      elements.push(
        <p key={`p-${elements.length}`} className={textClasses[theme]}>
          {trimmed}
        </p>,
      );
    }
  }

  flushList();
  return elements;
}

const RulesPage: FC<Props> = ({ theme }) => {
  const shop = SHOPPING_LIST.split('\n').filter((l) => l.trim().length);
  return (
    <div className="space-y-8">
      <section>
        <h2 className={`text-xl font-bold mb-2 ${textClasses[theme]}`}>
          Far County Rules
        </h2>
        {formatRules(FAR_COUNTY_RULES, theme)}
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
