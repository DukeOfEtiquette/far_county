import type { FC } from 'react';
import NameInput from './NameInput';
import ClassPicker from './ClassPicker';
import { classes } from '@src/constants/defaultData';
import { BASE_SKILL_NAMES } from '@src/constants/skills';
import useCreateCharacter from '@src/hooks/useCreateCharacter';
import { Theme } from '@src/hooks/useTheme';
import { bgClasses, textClasses } from '@src/theme/styles';

interface Props {
  state: ReturnType<typeof useCreateCharacter>;
  theme: Theme;
}

const CreateCharacterBasics: FC<Props> = ({ state, theme }) => (
  <>
    <NameInput value={state.name} onChange={state.setName} theme={theme} />
    <div
      className={
        state.clsName === 'Experienced Adventurer'
          ? 'border rounded p-2 space-y-2'
          : ''
      }
    >
      <ClassPicker
        value={state.clsName}
        classes={classes}
        onChange={state.setClsName}
        theme={theme}
      />
      {state.clsName === 'Experienced Adventurer' && (
        <>
          <h4 className={`font-bold ${textClasses[theme]}`}>Favored Skill</h4>
          <p className={`${textClasses[theme]}`}>Luck +15%</p>
          <p className={`${textClasses[theme]}`}>+5% to selected skill</p>
          <select
            className={`w-full p-2 rounded ${bgClasses[theme]} ${textClasses[theme]}`}
            value={state.favoredSkill}
            onChange={(e) => state.setFavoredSkill(e.target.value)}
          >
            {BASE_SKILL_NAMES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </>
      )}
    </div>
  </>
);

export default CreateCharacterBasics;
