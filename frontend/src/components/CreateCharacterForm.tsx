import type { FC } from 'react';
import { CreateButton } from './Randomizer';
import CreateCharacterBasics from './CreateCharacterBasics';
import CreateCharacterOptions from './CreateCharacterOptions';
import useCreateCharacter from '../hooks/useCreateCharacter';
import { Theme } from '../hooks/useTheme';

interface Props {
  state: ReturnType<typeof useCreateCharacter>;
  theme: Theme;
}

const CreateCharacterForm: FC<Props> = ({ state, theme }) => (
  <div className="space-y-4">
    <CreateCharacterBasics state={state} theme={theme} />
    <CreateCharacterOptions state={state} theme={theme} />
    <CreateButton onCreate={state.handleCreate} />
  </div>
);

export default CreateCharacterForm;
