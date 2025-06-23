import type { FC } from 'react';
import { Theme } from '../hooks/useTheme';
import { textClasses } from '../theme/styles';
import useTextFile from '../hooks/useTextFile';
import SpellTable from './SpellTable';

interface Props {
  theme: Theme;
}

const RulesPage: FC<Props> = ({ theme }) => {
  const rules = useTextFile('/rules/far_county.txt');
  const shopping = useTextFile('/rules/shopping_list.txt');

  return (
    <div className="space-y-8">
      <section>
        <h2 className={`text-xl font-bold mb-2 ${textClasses[theme]}`}>Far County Rules</h2>
        {rules.isLoading && <p>Loading...</p>}
        {rules.error && <p className="text-red-500">Failed to load</p>}
        {rules.data && (
          <pre className={`whitespace-pre-wrap ${textClasses[theme]}`}>{rules.data}</pre>
        )}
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
        {shopping.isLoading && <p>Loading...</p>}
        {shopping.error && <p className="text-red-500">Failed to load</p>}
        {shopping.data && (
          <pre className={`whitespace-pre-wrap ${textClasses[theme]}`}>{shopping.data}</pre>
        )}
      </section>
      <section>
        <h2 className={`text-xl font-bold mb-2 ${textClasses[theme]}`}>Spells</h2>
        <SpellTable theme={theme} />
      </section>
    </div>
  );
};

export default RulesPage;
