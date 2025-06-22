import type { FC } from 'react';
import Randomizer from './Randomizer';
import CreateCharacterBasics from './CreateCharacterBasics';
import CreateCharacterOptions from './CreateCharacterOptions';
import useCreateCharacter from '../hooks/useCreateCharacter';
import { Theme } from '../hooks/useTheme';
import { textClasses } from '../theme/styles';

interface Props {
  state: ReturnType<typeof useCreateCharacter>;
  theme: Theme;
}

const CreateCharacterForm: FC<Props> = ({ state, theme }) => (
  <div className="space-y-4">
    <h2 className={`text-xl font-bold ${textClasses[theme]}`}>
      Create Character
    </h2>
    <CreateCharacterBasics state={state} theme={theme} />
    <CreateCharacterOptions state={state} theme={theme} />
    <Randomizer
      onRandom={state.randomize}
      onCreate={state.handleCreate}
      theme={theme}
    />
  </div>
);

export default CreateCharacterForm;
