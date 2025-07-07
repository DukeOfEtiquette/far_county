import { type FC, useState } from 'react';
import { Theme } from '@src/hooks/useTheme';
import { textClasses } from '@src/theme/styles';
import TableControls from './TableControls';
import SpellRow from './SpellRow';
import { useSpellSearch } from '../hooks/useSpellSearch';

interface Props {
  theme: Theme;
}

const SpellTable: FC<Props> = ({ theme }) => {
  const [search, setSearch] = useState('');
  const [asc, setAsc] = useState(true);
  const spells = useSpellSearch(search, asc);
  return (
    <div className="space-y-2">
      <TableControls
        search={search}
        onSearch={setSearch}
        asc={asc}
        toggleAsc={() => setAsc(!asc)}
        placeholder="Filter spells"
        theme={theme}
      />
      <table className={`w-full border ${textClasses[theme]}`}>
        <thead>
          <tr className="border-b">
            <th className="cursor-pointer p-2" onClick={() => setAsc(!asc)}>
              Name
            </th>
            <th className="p-2">Description</th>
          </tr>
        </thead>
        <tbody>
          {spells.map((sp) => (
            <SpellRow key={sp.name} spell={sp} />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SpellTable;
