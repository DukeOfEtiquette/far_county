import { type FC, useMemo, useState } from 'react';
import { ABILITIES } from '@src/constants/abilities';
import { Theme } from '@src/hooks/useTheme';
import { bgClasses, textClasses } from '@src/theme/styles';

interface Props {
  theme: Theme;
}

const AbilitiesTable: FC<Props> = ({ theme }) => {
  const [search, setSearch] = useState('');
  const [asc, setAsc] = useState(true);
  const abilities = useMemo(() => {
    const query = search.toLowerCase();
    const filtered = ABILITIES.filter((a) => {
      if (!query) return true;
      return (
        a.name.toLowerCase().includes(query) ||
        a.description.toLowerCase().includes(query) ||
        a.classes.some((c) => c.toLowerCase().startsWith(query))
      );
    });
    const sorted = [...filtered].sort((a, b) =>
      asc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name),
    );
    return sorted;
  }, [search, asc]);
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        <input
          className={`flex-1 p-2 rounded border ${bgClasses[theme]} ${textClasses[theme]}`}
          placeholder="Filter abilities"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button
          className={`px-3 py-2 rounded border ${bgClasses[theme]} ${textClasses[theme]}`}
          onClick={() => setAsc(!asc)}
        >
          {asc ? 'A-Z' : 'Z-A'}
        </button>
      </div>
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
            <tr key={a.name} className="border-b">
              <td className="p-2 font-semibold">{a.name}</td>
              <td className="p-2">{a.description}</td>
              <td className="p-2">{a.classes.join(', ')}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AbilitiesTable;
