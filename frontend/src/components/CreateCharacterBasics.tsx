import type { FC } from 'react';
import NameInput from './NameInput';
import ClassPicker from './ClassPicker';
import Randomizer from './Randomizer';
import { classes } from '../constants/defaultData';
import useCreateCharacter from '../hooks/useCreateCharacter';
import { Theme } from '../hooks/useTheme';

interface Props {
  state: ReturnType<typeof useCreateCharacter>;
  theme: Theme;
}

const CreateCharacterBasics: FC<Props> = ({ state, theme }) => (
  <>
    <NameInput value={state.name} onChange={state.setName} theme={theme} />
    <div className="flex items-end gap-2 w-full">
      <div className="flex-1">
        <ClassPicker
          value={state.clsName}
          classes={classes}
          onChange={state.setClsName}
          theme={theme}
        />
      </div>
      <Randomizer
        onRandom={state.randomize}
        onCreate={state.handleCreate}
        theme={theme}
        showCreate={false}
      />
    </div>
  </>
);

export default CreateCharacterBasics;
