import type { FC } from 'react';
import { useState, useEffect } from 'react';
import SpellPicker from './SpellPicker';
import ImprovementPicker from './ImprovementPicker';
import { IMPROVEMENTS } from '@src/constants/improvements';
import { SPELLS } from '@src/constants/spells';
import useCreateCharacter from '@src/hooks/useCreateCharacter';
import { Theme } from '@src/hooks/useTheme';
import { BASE_SKILL_NAMES } from '@src/constants/skills';

interface Props {
  state: ReturnType<typeof useCreateCharacter>;
  theme: Theme;
}

const SpellImprovementPickers: FC<Props> = ({ state, theme }) => {
  const [spellChoice, setSpellChoice] = useState(SPELLS[0].name);
  const abilityOptions = IMPROVEMENTS.filter((a) =>
    a.classes.includes(state.clsName),
  );
  const [improvementChoice, setImprovementChoice] = useState(
    abilityOptions[0]?.name ?? '',
  );
  const [skillChoice, setSkillChoice] = useState(BASE_SKILL_NAMES[0]);
  useEffect(
    () => setImprovementChoice(abilityOptions[0]?.name ?? ''),
    [state.clsName, abilityOptions],
  );

  const addSpell = () =>
    !state.spells.includes(spellChoice) &&
    state.setSpells([...state.spells, spellChoice]);
  const addImprovement = () => state.addImprovement(improvementChoice);
  return (
    <>
      <SpellPicker
        choice={spellChoice}
        setChoice={setSpellChoice}
        add={addSpell}
        theme={theme}
      />
      <ImprovementPicker
        options={abilityOptions}
        choice={improvementChoice}
        setChoice={setImprovementChoice}
        skillChoice={skillChoice}
        setSkillChoice={setSkillChoice}
        skills={BASE_SKILL_NAMES}
        add={addImprovement}
        theme={theme}
      />
    </>
  );
};

export default SpellImprovementPickers;
