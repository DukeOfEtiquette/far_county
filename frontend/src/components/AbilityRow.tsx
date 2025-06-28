import type { FC } from 'react';
import type { AbilityInfo } from '@src/types';

interface Props {
  ability: AbilityInfo;
}

const AbilityRow: FC<Props> = ({ ability }) => (
  <tr key={ability.name} className="border-b">
    <td className="p-2 font-semibold">{ability.name}</td>
    <td className="p-2">{ability.description}</td>
    <td className="p-2">{ability.classes.join(', ')}</td>
  </tr>
);

export default AbilityRow;
