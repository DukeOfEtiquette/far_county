import type { FC } from 'react';
import { Character } from '@src/types';
import useCreateCharacter from '@src/hooks/useCreateCharacter';
import { Theme } from '@src/hooks/useTheme';
import CreateCharacterForm from './CreateCharacterForm';

interface Props {
  onCreate: (c: Character) => void;
  theme: Theme;
}

const CreateCharacter: FC<Props> = ({ onCreate, theme }) => {
  const state = useCreateCharacter(onCreate);
  return <CreateCharacterForm state={state} theme={theme} />;
};

export default CreateCharacter;
