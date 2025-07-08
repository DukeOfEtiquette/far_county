import { Character } from '@src/types';
import { calculateHp } from '@src/utils/derivedStats';

export default function useCharacterActions(
  character: Character,
  onUpdate: (c: Character) => void,
) {
  const increment = () => {
    const sessions = character.sessions + 1;
    const hp = calculateHp(character.skills, character.improvements, sessions);
    onUpdate({ ...character, sessions, hp });
  };

  const addWound = () =>
    onUpdate({ ...character, wounds: character.wounds + 1 });

  const healWound = () =>
    onUpdate({ ...character, wounds: Math.max(0, character.wounds - 1) });

  const addDamage = () =>
    onUpdate({ ...character, damage: character.damage + 1 });

  const healDamage = () =>
    onUpdate({ ...character, damage: Math.max(0, character.damage - 1) });

  return { increment, addWound, healWound, addDamage, healDamage };
}
