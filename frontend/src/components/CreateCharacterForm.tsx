import type { FC } from 'react';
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
    <div className="flex justify-end">
      <button
        onClick={state.handleCreate}
        className="px-4 py-2 bg-gold-500 rounded text-charred font-bold"
      >
        Create
      </button>
    </div>
  </div>
);

export default CreateCharacterForm;
