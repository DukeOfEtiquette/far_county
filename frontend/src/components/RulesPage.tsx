import { type FC, useEffect, useState } from 'react';
import { Theme } from '../hooks/useTheme';
import { textClasses } from '../theme/styles';
import SpellTable from './SpellTable';

interface Props {
  theme: Theme;
}

const RulesPage: FC<Props> = ({ theme }) => {
  const [rules, setRules] = useState('');
  const [shopping, setShopping] = useState('');

  useEffect(() => {
    fetch('/pdfs/far_county.txt')
      .then((r) => r.text())
      .then(setRules);
    fetch('/pdfs/shopping_list.txt')
      .then((r) => r.text())
      .then(setShopping);
  }, []);

  return (
    <div className="space-y-8">
      <section>
        <h2 className={`text-xl font-bold mb-2 ${textClasses[theme]}`}>
          Far County Rules
        </h2>
        {rules ? (
          <pre className={`whitespace-pre-wrap ${textClasses[theme]}`}>
            {rules}
          </pre>
        ) : (
          <p>Loading...</p>
        )}
      </section>
      <section>
        <h2 className={`text-xl font-bold mb-2 ${textClasses[theme]}`}>
          Character Sheet
        </h2>
        <a
          href="/pdfs/charsheet.pdf"
          className="underline"
          target="_blank"
          rel="noreferrer"
        >
          Download PDF
        </a>
      </section>
      <section>
        <h2 className={`text-xl font-bold mb-2 ${textClasses[theme]}`}>
          Shopping List
        </h2>
        {shopping ? (
          <pre className={`whitespace-pre-wrap ${textClasses[theme]}`}>
            {shopping}
          </pre>
        ) : (
          <p>Loading...</p>
        )}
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
