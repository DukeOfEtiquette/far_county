import { type FC, useState } from 'react';

interface Props {
  rating: number;
  onSave: (v: number) => void;
}

const SkillRating: FC<Props> = ({ rating, onSave }) => {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(String(rating));

  const startEditing = () => {
    setValue(String(rating));
    setEditing(true);
  };

  const save = () => {
    const trimmed = value.trim();
    onSave(trimmed === '' ? rating : parseInt(trimmed, 10));
    setEditing(false);
  };

  return editing ? (
    <input
      className="w-12 text-center rounded"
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
      onClick={startEditing}
    >
      {rating}%
    </span>
  );
};

export default SkillRating;
