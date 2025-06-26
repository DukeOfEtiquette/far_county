import type { FC } from 'react';

const MonsterTable: FC = () => (
  <table className="w-full border-collapse text-sm my-4">
    <thead>
      <tr>
        <th className="border p-2">d&nbsp;Roll</th>
        <th className="border p-2">Cut (Benefit)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td className="border p-2">1-3</td>
        <td className="border p-2">Scraps — no benefit</td>
      </tr>
      <tr>
        <td className="border p-2">4-5</td>
        <td className="border p-2">Meat — heal 2 Wounds</td>
      </tr>
      <tr>
        <td className="border p-2">6-7</td>
        <td className="border p-2">Viscera — remove an affliction</td>
      </tr>
      <tr>
        <td className="border p-2">8-9</td>
        <td className="border p-2">Bones — +1 max HP (to 30)</td>
      </tr>
      <tr>
        <td className="border p-2">10-12</td>
        <td className="border p-2">Rare Organ — roll d6 on Rare Organs</td>
      </tr>
      <tr>
        <td className="border p-2">13-14</td>
        <td className="border p-2">Brain — learn a random/thematic spell</td>
      </tr>
      <tr>
        <td className="border p-2">15-16</td>
        <td className="border p-2">Heart — gain three Advances</td>
      </tr>
    </tbody>
  </table>
);

export default MonsterTable;
