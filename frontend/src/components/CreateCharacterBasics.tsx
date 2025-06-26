import type { FC } from 'react';
import NameInput from './NameInput';
import ClassPicker from './ClassPicker';
import RandomButton from './RandomButton';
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
    <div className="flex flex-wrap gap-2 items-start">
      <RandomButton onClick={state.randomize} theme={theme} />
      <ClassPicker
        value={state.clsName}
        classes={classes}
        onChange={state.setClsName}
        theme={theme}
      />
    </div>
  </>
);

export default CreateCharacterBasics;
