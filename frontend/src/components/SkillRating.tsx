import { type FC, useState } from 'react';
import { Theme } from '@src/hooks/useTheme';
import { bgClasses, textClasses } from '@src/theme/styles';

interface Props {
  rating: number;
  onSave: (v: number) => void;
  theme: Theme;
  tooltip?: string;
  /** value to edit instead of the displayed rating */
  editValue?: number;
}

const SkillRating: FC<Props> = ({
  rating,
  onSave,
  theme,
  tooltip,
  editValue,
}) => {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(String(editValue ?? rating));

  const save = () => {
    const trimmed = value.trim();
    onSave(trimmed === '' ? (editValue ?? rating) : parseInt(trimmed, 10));
    setEditing(false);
  };

  return editing ? (
    <input
      className={`w-12 text-center rounded ${bgClasses[theme]} ${textClasses[theme]}`}
      value={value}
      autoFocus
      onChange={(e) => setValue(e.target.value)}
      onKeyDown={(e) =>
        e.key === 'Enter' && (e.target as HTMLInputElement).blur()
      }
      onBlur={save}
    />
  ) : (
    <span
      className="text-gold-400 w-12 text-center cursor-pointer relative group"
      onClick={() => {
        setValue(String(editValue ?? rating));
        setEditing(true);
      }}
    >
      {rating}%
      {tooltip && (
        <span
          role="tooltip"
          className="absolute left-0 bottom-full mb-1 hidden group-hover:block bg-gray-800 text-white text-base rounded p-1 z-10 whitespace-nowrap pointer-events-none"
        >
          {tooltip}
        </span>
      )}
    </span>
  );
};

export default SkillRating;
