import { type FC, useState } from 'react';
import { Theme } from '../hooks/useTheme';
import { bgClasses, textClasses } from '../theme/styles';

interface Props {
  rating: number;
  onSave: (v: number) => void;
  theme: Theme;
}

const SkillRating: FC<Props> = ({ rating, onSave, theme }) => {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(String(rating));

  const save = () => {
    const trimmed = value.trim();
    onSave(trimmed === '' ? rating : parseInt(trimmed, 10));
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
      className="text-gold-400 w-12 text-center cursor-pointer"
      onClick={() => {
        setValue(String(rating));
        setEditing(true);
      }}
    >
      {rating}%
    </span>
  );
};

export default SkillRating;
