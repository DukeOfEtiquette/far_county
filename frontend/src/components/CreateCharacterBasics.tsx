import type { FC } from 'react';
import NameInput from './NameInput';
import ClassPicker from './ClassPicker';
import { classes } from '@src/constants/defaultData';
import { SKILLS } from '@src/constants/skills';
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
    <div>
      <ClassPicker
        value={state.clsName}
        classes={classes}
        onChange={state.setClsName}
        theme={theme}
      />
    </div>
    {state.clsName === 'Experienced Adventurer' && (
      <div className="space-y-1">
        <h3 className={`font-bold ${textClasses[theme]}`}>Favored Skill</h3>
        <p className={`text-sm ${textClasses[theme]}`}>Luck +5%</p>
        <select
          className={`w-full p-2 rounded ${bgClasses[theme]} ${textClasses[theme]}`}
          value={state.favoredSkill}
          onChange={(e) => state.setFavoredSkill(e.target.value)}
        >
          {SKILLS.map((s) => (
            <option key={s.name}>{s.name}</option>
          ))}
        </select>
      </div>
    )}
  </>
);

export default CreateCharacterBasics;
