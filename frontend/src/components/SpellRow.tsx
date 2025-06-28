import type { FC } from 'react';
import type { Spell } from '@src/types';

interface Props {
  spell: Spell;
}

const SpellRow: FC<Props> = ({ spell }) => (
  <tr key={spell.name} className="border-b">
    <td className="p-2 font-semibold">{spell.name}</td>
    <td className="p-2">{spell.description}</td>
  </tr>
);

export default SpellRow;
