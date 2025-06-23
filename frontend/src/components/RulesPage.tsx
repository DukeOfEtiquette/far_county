import { FC, useEffect, useState } from 'react';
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
    fetch('/far_county.txt')
      .then((res) => res.text())
      .then(setRules);
    fetch('/shopping_list.txt')
      .then((res) => res.text())
      .then(setShopping);
  }, []);

  return (
    <div className="space-y-8">
      <section>
        <h2 className={`text-xl font-bold mb-2 ${textClasses[theme]}`}>
          Far County Rules
        </h2>
        <pre className={`whitespace-pre-wrap ${textClasses[theme]}`}>{rules}</pre>
      </section>
      <section>
        <h2 className={`text-xl font-bold mb-2 ${textClasses[theme]}`}>Character Sheet</h2>
        <iframe
          src="/pdfs/charsheet.pdf"
          className="w-full h-[600px] border border-bronze"
        ></iframe>
      </section>
      <section>
        <h2 className={`text-xl font-bold mb-2 ${textClasses[theme]}`}>Shopping List</h2>
        <pre className={`whitespace-pre-wrap ${textClasses[theme]}`}>{shopping}</pre>
      </section>
      <section>
        <h2 className={`text-xl font-bold mb-2 ${textClasses[theme]}`}>Spells</h2>
        <SpellTable theme={theme} />
      </section>
    </div>
  );
};

export default RulesPage;
