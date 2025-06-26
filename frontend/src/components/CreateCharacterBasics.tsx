import type { FC } from 'react';
import NameInput from './NameInput';
import ClassPicker from './ClassPicker';
import { classes } from '../constants/defaultData';
import useCreateCharacter from '../hooks/useCreateCharacter';
import { Theme } from '../hooks/useTheme';
import { RandomButton } from './Randomizer';

interface Props {
  state: ReturnType<typeof useCreateCharacter>;
  theme: Theme;
}

const CreateCharacterBasics: FC<Props> = ({ state, theme }) => (
  <>
    <NameInput value={state.name} onChange={state.setName} theme={theme} />
    <div className="flex flex-wrap gap-2 items-end">
      <div className="flex-1 min-w-0">
        <ClassPicker
          value={state.clsName}
          classes={classes}
          onChange={state.setClsName}
          theme={theme}
        />
      </div>
      <RandomButton onRandom={state.randomize} theme={theme} />
    </div>
  </>
);

export default CreateCharacterBasics;
