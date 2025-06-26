import type { FC } from 'react';
import NameInput from './NameInput';
import ClassPicker from './ClassPicker';
import { classes } from '../constants/defaultData';
import useCreateCharacter from '../hooks/useCreateCharacter';
import { Theme } from '../hooks/useTheme';
import { buttonClasses } from '../theme/styles';
import { deleteClasses } from '../theme/classes';

interface Props {
  state: ReturnType<typeof useCreateCharacter>;
  theme: Theme;
}

const CreateCharacterBasics: FC<Props> = ({ state, theme }) => (
  <>
    <NameInput value={state.name} onChange={state.setName} theme={theme} />
    <div className="flex gap-2">
      <button
        onClick={state.randomize}
        className={`flex-1 px-4 py-2 rounded ${buttonClasses[theme]}`}
      >
        Random
      </button>
      <button
        onClick={state.clearForm}
        className={`flex-1 px-4 py-2 rounded text-white ${deleteClasses[theme]}`}
      >
        Clear
      </button>
    </div>
    <div>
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
