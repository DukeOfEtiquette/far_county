import type { FC } from 'react';
import NameInput from './NameInput';
import ClassPicker from './ClassPicker';
import { classes, baseSkills } from '@src/constants/defaultData';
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
      {state.clsName === 'Experienced Adventurer' && (
        <div className="mt-2">
          <label className={`${textClasses[theme]} mr-2`}>Favored Skill</label>
          <select
            data-testid="favored-select"
            className={`p-2 rounded ${bgClasses[theme]} ${textClasses[theme]}`}
            value={state.favoredSkill}
            onChange={(e) => state.setFavoredSkill(e.target.value)}
          >
            <option value="">Select Skill</option>
            {baseSkills.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
      )}
    </div>
  </>
);

export default CreateCharacterBasics;
