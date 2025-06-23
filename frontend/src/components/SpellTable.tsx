import { FC, useState } from 'react';
import { SPELLS } from '../constants/spells';
import { Theme } from '../hooks/useTheme';
import { bgClasses, textClasses } from '../theme/styles';

interface Props {
  theme: Theme;
}

const SpellTable: FC<Props> = ({ theme }) => {
  const [filter, setFilter] = useState('');
  const [asc, setAsc] = useState(true);
  const filtered = SPELLS.filter((s) =>
    s.name.toLowerCase().includes(filter.toLowerCase()),
  );
  const sorted = [...filtered].sort((a, b) =>
    asc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name),
  );

  return (
    <div className={`space-y-2 ${textClasses[theme]}`}>
      <div className="flex space-x-2">
        <input
          placeholder="Filter spells"
          aria-label="Filter spells"
          className={`flex-1 p-2 rounded ${bgClasses[theme]} ${textClasses[theme]}`}
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
        <button
          onClick={() => setAsc(!asc)}
          className={`px-2 py-1 rounded ${bgClasses[theme]} ${textClasses[theme]}`}
        >
          Sort {asc ? '↓' : '↑'}
        </button>
      </div>
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b">
            <th
              className="text-left cursor-pointer"
              onClick={() => setAsc(!asc)}
            >
              Name
            </th>
            <th className="text-left">Description</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((sp) => (
            <tr key={sp.name} className="border-t">
              <td className="font-semibold pr-2 align-top">{sp.name}</td>
              <td className="align-top">{sp.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SpellTable;
