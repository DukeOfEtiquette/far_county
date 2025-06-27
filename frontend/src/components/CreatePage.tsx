import type { FC } from 'react';
import CreateCharacter from './CreateCharacter';
import { Character } from '@src/types';
import { useNavigate } from 'react-router-dom';
import { Theme } from '@src/hooks/useTheme';

interface Props {
  onCreate: (c: Character) => void;
  theme: Theme;
}

const CreatePage: FC<Props> = ({ onCreate, theme }) => {
  const navigate = useNavigate();

  const handleCreate = (c: Character) => {
    onCreate(c);
    navigate('/');
  };

  return (
    <div className="max-w-lg mx-auto">
      <CreateCharacter onCreate={handleCreate} theme={theme} />
    </div>
  );
};

export default CreatePage;
