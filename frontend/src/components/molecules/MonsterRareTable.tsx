import type { FC } from 'react';

const MonsterRareTable: FC = () => (
  <table className="w-full border-collapse text-sm my-4">
    <thead>
      <tr>
        <th className="border p-2">d6</th>
        <th className="border p-2">Organ (Benefit)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td className="border p-2">1</td>
        <td className="border p-2">Eyes — gain special sense</td>
      </tr>
      <tr>
        <td className="border p-2">2</td>
        <td className="border p-2">Spinal Cord — gain thematic Lore</td>
      </tr>
      <tr>
        <td className="border p-2">3</td>
        <td className="border p-2">Tongue — speak monster language</td>
      </tr>
      <tr>
        <td className="border p-2">4</td>
        <td className="border p-2">Glands — random beneficial mutation</td>
      </tr>
      <tr>
        <td className="border p-2">5</td>
        <td className="border p-2">Teeth/Claws/Horn — weapon +2 Hits</td>
      </tr>
      <tr>
        <td className="border p-2">6</td>
        <td className="border p-2">Hide/Scales — armour +2 Guard</td>
      </tr>
    </tbody>
  </table>
);

export default MonsterRareTable;
