import type { FC } from 'react';
import type { Ability } from '@src/types';
import { Theme } from '@src/hooks/useTheme';
import AbilityPicker from './AbilityPicker';
import AbilityItems from './AbilityItems';
import useAbilityState from '@src/hooks/useAbilityState';
import type { AbilityInfo } from '@src/types/abilityInfo';
import { textClasses } from '@src/theme/styles';

interface Props {
  abilities: Ability[];
  options: AbilityInfo[];
  onChange: (abilities: Ability[]) => void;
  theme: Theme;
}

const AbilitySelector: FC<Props> = ({
  abilities,
  options,
  onChange,
  theme,
}) => {
  const { choice, setChoice, add, remove } = useAbilityState(
    abilities,
    onChange,
    options,
  );
  return (
    <div className="space-y-2 border rounded p-2">
      <h3 className={`font-bold ${textClasses[theme]}`}>Abilities</h3>
      <AbilityPicker
        options={options}
        choice={choice}
        setChoice={setChoice}
        add={add}
        theme={theme}
      />
      <AbilityItems abilities={abilities} remove={remove} theme={theme} />
    </div>
  );
};

export default AbilitySelector;
