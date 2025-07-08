import type { FC } from 'react';
import NameInput from './NameInput';
import ClassPicker from './ClassPicker';
import FavoredSkillSection from './FavoredSkillSection';
import { classes } from '@src/constants/defaultData';
import useCreateCharacter from '@src/hooks/useCreateCharacter';
import { Theme } from '@src/hooks/useTheme';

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
    {(() => {
      const cls = classes.find((c) => c.name === state.clsName);
      return cls && cls.chooseFavoredSkill ? (
        <FavoredSkillSection
          cls={cls}
          value={state.favoredSkill}
          onChange={state.setFavoredSkill}
          theme={theme}
        />
      ) : null;
    })()}
  </>
);

export default CreateCharacterBasics;
