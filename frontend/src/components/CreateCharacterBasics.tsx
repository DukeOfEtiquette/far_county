import type { FC } from 'react';
import NameInput from './NameInput';
import ClassPicker from './ClassPicker';
import { classes } from '../constants/defaultData';
import useCreateCharacter from '../hooks/useCreateCharacter';
import { Theme } from '../hooks/useTheme';
import { buttonClasses } from '../theme/styles';

interface Props {
  state: ReturnType<typeof useCreateCharacter>;
  theme: Theme;
}

const CreateCharacterBasics: FC<Props> = ({ state, theme }) => (
  <>
    <NameInput value={state.name} onChange={state.setName} theme={theme} />
    <div className="flex flex-wrap gap-2 items-start">
      <button
        onClick={state.randomize}
        className={`px-4 py-2 rounded ${buttonClasses[theme]}`}
      >
        Random
      </button>
      <div className="flex-1">
        <ClassPicker
          value={state.clsName}
          classes={classes}
          onChange={state.setClsName}
          theme={theme}
        />
      </div>
    </div>
  </>
);

export default CreateCharacterBasics;
