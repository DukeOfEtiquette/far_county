import type { FC } from 'react';
import { Theme } from '../hooks/useTheme';
import { textClasses } from '../theme/styles';
import SpellTable from './SpellTable';
import { FAR_COUNTY_RULES, SHOPPING_LIST } from '../constants/farCountyRules';

interface RuleLine {
  type: 'heading' | 'text' | 'bullet';
  text: string;
}

function parseRules(text: string): RuleLine[] {
  return text
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.length && !/^[0-9]+$/.test(l))
    .map((line) => {
      if (
        line.startsWith('') ||
        line.startsWith('') ||
        /^[0-9]+[).]/.test(line)
      ) {
        return { type: 'bullet', text: line.replace(/^\S+\s*/, '') };
      }
      const isHeading =
        /^[A-Z][A-Za-z\s',-]{0,40}$/.test(line) && !line.endsWith('.');
      if (isHeading) {
        return { type: 'heading', text: line };
      }
      return { type: 'text', text: line };
    });
}

interface Props {
  theme: Theme;
}

const RulesPage: FC<Props> = ({ theme }) => {
  const rules = parseRules(FAR_COUNTY_RULES);
  const shop = SHOPPING_LIST.split('\n').filter((l) => l.trim().length);
  return (
    <div className="space-y-8">
      <section>
        <h2 className={`text-xl font-bold mb-2 ${textClasses[theme]}`}>
          Far County Rules
        </h2>
        {(() => {
          const elements: JSX.Element[] = [];
          let list: JSX.Element[] = [];
          rules.forEach((r, i) => {
            if (r.type === 'bullet') {
              list.push(
                <li key={`b${i}`} className={textClasses[theme]}>
                  {r.text}
                </li>,
              );
              return;
            }
            if (list.length) {
              elements.push(
                <ul
                  key={`l${i}`}
                  className={`list-disc pl-5 space-y-1 ${textClasses[theme]}`}
                >
                  {list}
                </ul>,
              );
              list = [];
            }
            if (r.type === 'heading') {
              elements.push(
                <h3
                  key={`h${i}`}
                  className={`text-lg font-semibold mt-4 ${textClasses[theme]}`}
                >
                  {r.text}
                </h3>,
              );
            } else {
              elements.push(
                <p key={`p${i}`} className={textClasses[theme]}>
                  {r.text}
                </p>,
              );
            }
          });
          if (list.length) {
            elements.push(
              <ul
                key="lend"
                className={`list-disc pl-5 space-y-1 ${textClasses[theme]}`}
              >
                {list}
              </ul>,
            );
          }
          return elements;
        })()}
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
