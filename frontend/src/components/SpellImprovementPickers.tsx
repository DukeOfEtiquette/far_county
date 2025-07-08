import type { FC } from 'react';
import { useState, useEffect } from 'react';
import SpellPicker from './SpellPicker';
import ImprovementPicker from './ImprovementPicker';
import { IMPROVEMENTS } from '@src/constants/improvements';
import { SPELLS } from '@src/constants/spells';
import useCreateCharacter from '@src/hooks/useCreateCharacter';
import { Theme } from '@src/hooks/useTheme';

interface Props {
  state: ReturnType<typeof useCreateCharacter>;
  theme: Theme;
}

const SpellImprovementPickers: FC<Props> = ({ state, theme }) => {
  const [spellChoice, setSpellChoice] = useState(SPELLS[0].name);
  const improvementOptions = IMPROVEMENTS.filter((a) =>
    a.classes.includes(state.clsName),
  );
  const [improvementChoice, setImprovementChoice] = useState(
    improvementOptions[0]?.name ?? '',
  );
  useEffect(
    () => setImprovementChoice(improvementOptions[0]?.name ?? ''),
    [state.clsName, improvementOptions],
  );
  const addSpell = () =>
    !state.spells.includes(spellChoice) &&
    state.setSpells([...state.spells, spellChoice]);
  return (
    <>
      <SpellPicker
        choice={spellChoice}
        setChoice={setSpellChoice}
        add={addSpell}
        theme={theme}
      />
      <ImprovementPicker
        options={improvementOptions}
        choice={improvementChoice}
        setChoice={setImprovementChoice}
        add={() => state.addImprovement(improvementChoice)}
        theme={theme}
      />
    </>
  );
};

export default SpellImprovementPickers;
