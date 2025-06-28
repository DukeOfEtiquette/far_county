import type { FC } from 'react';
import { Theme } from '@src/hooks/useTheme';
import { bgClasses, textClasses } from '@src/theme/styles';

interface Props {
  search: string;
  onSearch: (v: string) => void;
  asc: boolean;
  toggleAsc: () => void;
  placeholder: string;
  theme: Theme;
}

const TableControls: FC<Props> = ({
  search,
  onSearch,
  asc,
  toggleAsc,
  placeholder,
  theme,
}) => (
  <div className="flex flex-wrap gap-2">
    <input
      className={`flex-1 p-2 rounded border ${bgClasses[theme]} ${textClasses[theme]}`}
      placeholder={placeholder}
      value={search}
      onChange={(e) => onSearch(e.target.value)}
    />
    <button
      className={`px-3 py-2 rounded border ${bgClasses[theme]} ${textClasses[theme]}`}
      onClick={toggleAsc}
    >
      {asc ? 'A-Z' : 'Z-A'}
    </button>
  </div>
);

export default TableControls;
