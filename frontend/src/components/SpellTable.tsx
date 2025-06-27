import { type FC, useMemo, useState } from 'react';
import { SPELLS } from '@src/constants/spells';
import { Theme } from '@src/hooks/useTheme';
import { bgClasses, textClasses } from '@src/theme/styles';

interface Props {
  theme: Theme;
}

const SpellTable: FC<Props> = ({ theme }) => {
  const [search, setSearch] = useState('');
  const [asc, setAsc] = useState(true);
  const spells = useMemo(() => {
    const query = search.toLowerCase();
    const filtered = SPELLS.filter((s) => {
      if (!query) return true;
      return s.name
        .toLowerCase()
        .split(/[\s/]+/)
        .some((word) => word.startsWith(query));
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
          placeholder="Filter spells"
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
          </tr>
        </thead>
        <tbody>
          {spells.map((sp) => (
            <tr key={sp.name} className="border-b">
              <td className="p-2 font-semibold">{sp.name}</td>
              <td className="p-2">{sp.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SpellTable;
