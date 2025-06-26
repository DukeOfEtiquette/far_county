import type { FC } from 'react';

const BonusTable: FC = () => (
  <table className="w-full border-collapse text-sm my-4">
    <thead>
      <tr>
        <th className="border p-2">Weapon</th>
        <th className="border p-2">Point Blank</th>
        <th className="border p-2">Close</th>
        <th className="border p-2">Distant</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td className="border p-2">Hand Weapon</td>
        <td className="border p-2">+Might Bonus</td>
        <td className="border p-2">+0</td>
        <td className="border p-2">—</td>
      </tr>
      <tr>
        <td className="border p-2">Improvised</td>
        <td className="border p-2">+0</td>
        <td className="border p-2">-2</td>
        <td className="border p-2">—</td>
      </tr>
      <tr>
        <td className="border p-2">Pistol</td>
        <td className="border p-2">+2</td>
        <td className="border p-2">+1</td>
        <td className="border p-2">+0</td>
      </tr>
      <tr>
        <td className="border p-2">Rifle</td>
        <td className="border p-2">—</td>
        <td className="border p-2">+3</td>
        <td className="border p-2">+2</td>
      </tr>
      <tr>
        <td className="border p-2">Shotgun</td>
        <td className="border p-2">+4</td>
        <td className="border p-2">+0 (blast)</td>
        <td className="border p-2">-4 (blast)</td>
      </tr>
    </tbody>
  </table>
);

export default BonusTable;
