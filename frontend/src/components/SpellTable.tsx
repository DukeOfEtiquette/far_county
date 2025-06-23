import { type FC, useState } from 'react';
import { SPELLS } from '../constants/spells';
import { Theme } from '../hooks/useTheme';
import { textClasses, bgClasses } from '../theme/styles';

interface Props {
  theme: Theme;
}

const SpellTable: FC<Props> = ({ theme }) => {
  const [filter, setFilter] = useState('');
  const [asc, setAsc] = useState(true);

  const filtered = SPELLS.filter(
    (s) =>
      s.name.toLowerCase().includes(filter.toLowerCase()) ||
      s.description.toLowerCase().includes(filter.toLowerCase())
  );

  const sorted = [...filtered].sort((a, b) => {
    const cmp = a.name.localeCompare(b.name);
    return asc ? cmp : -cmp;
  });

  return (
    <div>
      <div className="flex mb-2">
        <input
          aria-label="filter spells"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className={`flex-1 p-2 rounded border ${bgClasses[theme]} ${textClasses[theme]}`}
        />
        <button
          onClick={() => setAsc(!asc)}
          className={`ml-2 px-3 py-2 rounded ${bgClasses[theme]} ${textClasses[theme]}`}
        >
          Sort {asc ? '▲' : '▼'}
        </button>
      </div>
      <table className={`w-full text-left ${textClasses[theme]}`}>
        <thead>
          <tr>
            <th className="px-2 py-1">Name</th>
            <th className="px-2 py-1">Description</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((sp) => (
            <tr key={sp.name} className="border-t">
              <td className="px-2 py-1 font-semibold">{sp.name}</td>
              <td className="px-2 py-1">{sp.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SpellTable;
