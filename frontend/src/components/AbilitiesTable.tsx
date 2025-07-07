import { type FC, useState } from 'react';
import { Theme } from '@src/hooks/useTheme';
import { textClasses } from '@src/theme/styles';
import TableControls from './TableControls';
import AbilityRow from './AbilityRow';
import { useAbilitySearch } from '../hooks/useAbilitySearch';

interface Props {
  theme: Theme;
}

const AbilitiesTable: FC<Props> = ({ theme }) => {
  const [search, setSearch] = useState('');
  const [asc, setAsc] = useState(true);
  const abilities = useAbilitySearch(search, asc);
  return (
    <div className="space-y-2">
      <TableControls
        search={search}
        onSearch={setSearch}
        asc={asc}
        toggleAsc={() => setAsc(!asc)}
        placeholder="Filter abilities"
        theme={theme}
      />
      <table className={`w-full border ${textClasses[theme]}`}>
        <thead>
          <tr className="border-b">
            <th className="cursor-pointer p-2" onClick={() => setAsc(!asc)}>
              Name
            </th>
            <th className="p-2">Description</th>
            <th className="p-2">Classes</th>
          </tr>
        </thead>
        <tbody>
          {abilities.map((a) => (
            <AbilityRow key={a.name} ability={a} />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AbilitiesTable;
