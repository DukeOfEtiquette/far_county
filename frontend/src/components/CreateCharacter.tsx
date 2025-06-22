import React from 'react';
import { Character } from '../types';
import useCreateCharacter from '../hooks/useCreateCharacter';
import { Theme } from '../hooks/useTheme';
import CreateCharacterForm from './CreateCharacterForm';

interface Props {
  onCreate: (c: Character) => void;
  theme: Theme;
}

const CreateCharacter: React.FC<Props> = ({ onCreate, theme }) => {
  const state = useCreateCharacter(onCreate);
  return <CreateCharacterForm state={state} theme={theme} />;
};

export default CreateCharacter;
