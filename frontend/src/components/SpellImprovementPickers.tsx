import type { FC } from 'react';
import { useState } from 'react';
import SpellPicker from './SpellPicker';
import { SPELLS } from '@src/constants/spells';
import useCreateCharacter from '@src/hooks/useCreateCharacter';
import { Theme } from '@src/hooks/useTheme';

interface Props {
  state: ReturnType<typeof useCreateCharacter>;
  theme: Theme;
}

const SpellImprovementPickers: FC<Props> = ({ state, theme }) => {
  const [spellChoice, setSpellChoice] = useState(SPELLS[0].name);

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
    </>
  );
};

export default SpellImprovementPickers;
