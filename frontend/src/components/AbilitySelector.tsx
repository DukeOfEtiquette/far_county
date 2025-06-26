import type { FC } from 'react';
import type { Ability } from '../types';
import { Theme } from '../hooks/useTheme';
import AbilityInput from './AbilityInput';
import AbilityItems from './AbilityItems';
import useAbilityState from '../hooks/useAbilityState';
import { textClasses } from '../theme/styles';

interface Props {
  abilities: Ability[];
  onChange: (abilities: Ability[]) => void;
  theme: Theme;
}

const AbilitySelector: FC<Props> = ({ abilities, onChange, theme }) => {
  const { name, description, setName, setDescription, add, remove } =
    useAbilityState(abilities, onChange);
  return (
    <div className="space-y-2 border rounded p-2">
      <h3 className={`font-bold ${textClasses[theme]}`}>Abilities</h3>
      <AbilityInput
        name={name}
        description={description}
        setName={setName}
        setDescription={setDescription}
        add={add}
        theme={theme}
      />
      <AbilityItems abilities={abilities} remove={remove} theme={theme} />
    </div>
  );
};

export default AbilitySelector;
