import { type FC } from 'react';
import { Theme } from '../hooks/useTheme';
import { textClasses } from '../theme/styles';

interface Props {
  theme: Theme;
}

const COMBAT_TOOLS = [
  { name: 'Hand Weapon, Bow', cost: '10' },
  { name: 'Pair of Pistols', cost: '35' },
  { name: 'Rifle', cost: '50' },
  { name: 'Shotgun', cost: '60' },
  { name: 'Cannon', cost: '500' },
  { name: 'Armor', cost: '50' },
];

const SUNDRIES = [
  { name: 'Tool (lantern, crowbar, etc.)', cost: '1' },
  { name: 'Luxury Good (spyglass, fine clothes, etc.)', cost: '10' },
  { name: 'Chemicals (acid, antitoxin, etc.)', cost: '2' },
  { name: 'Explosives', cost: '1' },
  { name: 'Quantum Supplies', cost: '5' },
  { name: 'Fine Meal', cost: '1' },
];

const ROOM_BOARD = [
  { name: 'Dormitory Bed', cost: '5' },
  { name: 'Boarding House', cost: '10' },
  { name: 'House Rental', cost: '20' },
];

const HIRELINGS = [
  { name: 'Porter or Laborer', cost: '2' },
  { name: 'Craftsman or Expert', cost: '4' },
  { name: 'Soldier', cost: '6' },
];

const ANIMALS = [
  { name: 'Small Animal', cost: '1' },
  { name: 'Working Dog / Hunting Raptor', cost: '5' },
  { name: 'Livestock', cost: '20' },
  { name: 'Pack Animal', cost: '150' },
  { name: 'Saddle Horse', cost: '250' },
];

const ShoppingTable: FC<Props> = ({ theme }) => (
  <div className={`space-y-4 ${textClasses[theme]}`}>
    <h3 className="text-xl font-semibold">Goods &amp; Services</h3>
    <div className="space-y-2">
      <h4 className="font-semibold">Combat Tools</h4>
      <table className="w-full border-collapse text-sm">
        <tbody>
          {COMBAT_TOOLS.map((item) => (
            <tr key={item.name}>
              <td className="border p-2">{item.name}</td>
              <td className="border p-2 text-right">{item.cost}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h4 className="font-semibold mt-2">Sundries</h4>
      <table className="w-full border-collapse text-sm">
        <tbody>
          {SUNDRIES.map((item) => (
            <tr key={item.name}>
              <td className="border p-2">{item.name}</td>
              <td className="border p-2 text-right">{item.cost}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h4 className="font-semibold mt-2">Room &amp; Board (per week)</h4>
      <table className="w-full border-collapse text-sm">
        <tbody>
          {ROOM_BOARD.map((item) => (
            <tr key={item.name}>
              <td className="border p-2">{item.name}</td>
              <td className="border p-2 text-right">{item.cost}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h4 className="font-semibold mt-2">Hirelings (per day)</h4>
      <table className="w-full border-collapse text-sm">
        <tbody>
          {HIRELINGS.map((item) => (
            <tr key={item.name}>
              <td className="border p-2">{item.name}</td>
              <td className="border p-2 text-right">{item.cost}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="italic text-sm">
        Unless otherwise noted, hirelings have 10 HP and +0 in all stats.
      </p>
      <h4 className="font-semibold mt-2">Animals</h4>
      <table className="w-full border-collapse text-sm">
        <tbody>
          {ANIMALS.map((item) => (
            <tr key={item.name}>
              <td className="border p-2">{item.name}</td>
              <td className="border p-2 text-right">{item.cost}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default ShoppingTable;
