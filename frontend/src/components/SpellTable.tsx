import { type FC, useState } from 'react';
import { SPELLS } from '../constants/spells';
import { Theme } from '../hooks/useTheme';
import { textClasses, bgClasses } from '../theme/styles';

interface Props {
  theme: Theme;
}

const SpellTable: FC<Props> = ({ theme }) => {
  const [query, setQuery] = useState('');
  const [asc, setAsc] = useState(true);

  const filtered = SPELLS.filter((s) =>
    `${s.name} ${s.description}`.toLowerCase().includes(query.toLowerCase()),
  ).sort((a, b) =>
    asc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name),
  );

  return (
    <div>
      <div className="flex mb-2">
        <input
          placeholder="Filter..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className={`flex-1 p-1 rounded border ${bgClasses[theme]} ${textClasses[theme]}`}
        />
        <button
          onClick={() => setAsc(!asc)}
          className={`ml-2 px-2 rounded ${bgClasses[theme]} ${textClasses[theme]}`}
        >
          Sort {asc ? '↓' : '↑'}
        </button>
      </div>
      <table className={`w-full border-collapse ${textClasses[theme]}`}>
        <thead>
          <tr>
            <th className="border p-1">Name</th>
            <th className="border p-1">Description</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((spell) => (
            <tr key={spell.name} className="odd:bg-gray-200">
              <td className="border p-1">{spell.name}</td>
              <td className="border p-1">{spell.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SpellTable;
