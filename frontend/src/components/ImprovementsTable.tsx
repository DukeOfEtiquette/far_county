import { type FC, useState } from 'react';
import { Theme } from '@src/hooks/useTheme';
import { textClasses } from '@src/theme/styles';
import TableControls from './TableControls';
import ImprovementRow from './ImprovementRow';
import { useImprovementSearch } from '../hooks/useImprovementSearch';

interface Props {
  theme: Theme;
}

const ImprovementsTable: FC<Props> = ({ theme }) => {
  const [search, setSearch] = useState('');
  const [asc, setAsc] = useState(true);
  const improvements = useImprovementSearch(search, asc);
  return (
    <div className="space-y-2">
      <TableControls
        search={search}
        onSearch={setSearch}
        asc={asc}
        toggleAsc={() => setAsc(!asc)}
        placeholder="Filter improvements"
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
          {improvements.map((a) => (
            <ImprovementRow key={a.name} improvement={a} />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ImprovementsTable;
