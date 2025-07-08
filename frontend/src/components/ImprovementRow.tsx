import type { FC } from 'react';
import type { ImprovementInfo } from '@src/types';

interface Props {
  improvement: ImprovementInfo;
}

const ImprovementRow: FC<Props> = ({ improvement }) => (
  <tr key={improvement.name} className="border-b">
    <td className="p-2 font-semibold">{improvement.name}</td>
    <td className="p-2">{improvement.description}</td>
    <td className="p-2">{improvement.classes.join(', ')}</td>
  </tr>
);

export default ImprovementRow;
