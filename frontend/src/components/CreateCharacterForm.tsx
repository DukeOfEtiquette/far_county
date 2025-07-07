import type { FC } from 'react';
import Randomizer from './Randomizer';
import CreateCharacterBasics from './CreateCharacterBasics';
import CreateCharacterOptions from './CreateCharacterOptions';
import SkillSection from './SkillSection';
import useCreateCharacter from '@src/hooks/useCreateCharacter';
import { Theme } from '@src/hooks/useTheme';

interface Props {
  state: ReturnType<typeof useCreateCharacter>;
  theme: Theme;
}

const CreateCharacterForm: FC<Props> = ({ state, theme }) => (
  <div className="space-y-4">
    <CreateCharacterBasics state={state} theme={theme} />
    <SkillSection
      chosen={state.chosen}
      toggle={state.toggle}
      randomizeStats={state.randomizeStats}
      clearStats={state.clearStats}
      theme={theme}
    />
    <CreateCharacterOptions state={state} theme={theme} />
    <Randomizer
      onRandom={state.randomizeStats}
      onCreate={state.handleCreate}
      theme={theme}
      showRandom={false}
    />
  </div>
);

export default CreateCharacterForm;
