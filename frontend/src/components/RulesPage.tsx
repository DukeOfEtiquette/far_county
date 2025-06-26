import { useEffect, type FC } from 'react';
import { useLocation } from 'react-router-dom';
import { Theme } from '../hooks/useTheme';
import { textClasses } from '../theme/styles';
import { RULES_TOKENS } from '../constants/rulesTokens';

const tokens = RULES_TOKENS;
interface Props {
  theme: Theme;
}

const RulesPage: FC<Props> = ({ theme }) => {
  const location = useLocation();
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.substring(1);
      const el = document.getElementById(id);
      el?.scrollIntoView();
    }
  }, [location]);

  return (
    <div
      className={`max-w-3xl mx-auto p-8 space-y-6 font-serif ${textClasses[theme]}`}
    >
      {tokens.map((t, idx) => {
        if (t.type === 'heading') {
          const Tag = `h${t.level}` as keyof JSX.IntrinsicElements;
          const id = t.text === 'Spellcasting' ? 'spellcasting' : undefined;
          const classes =
            t.level === 1
              ? 'text-3xl font-display uppercase text-center'
              : t.level === 2
                ? 'text-2xl font-bold border-b-2 inline-block pb-1'
                : 'text-xl font-semibold mt-4';
          return (
            <Tag key={idx} id={id} className={classes}>
              {t.text}
            </Tag>
          );
        }
        if (t.type === 'p') {
          return (
            <p
              key={idx}
              className={
                t.text?.startsWith('Designed') ? 'text-center' : undefined
              }
            >
              {t.text}
            </p>
          );
        }
        if (t.type === 'ul') {
          return (
            <ul key={idx} className="list-disc ml-5">
              {t.items!.map((it, i) => (
                <li key={i}>{it}</li>
              ))}
            </ul>
          );
        }
        if (t.type === 'ol') {
          return (
            <ol key={idx} className="list-decimal ml-5 space-y-1">
              {t.items!.map((it, i) => (
                <li key={i}>{it}</li>
              ))}
            </ol>
          );
        }
        if (t.type === 'bonusTable') {
          return (
            <table key={idx} className="w-full border-collapse text-sm my-4">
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
        }
        if (t.type === 'monsterTable') {
          return (
            <table key={idx} className="w-full border-collapse text-sm my-4">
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
                  <td className="border p-2">
                    Rare Organ — roll d6 on Rare Organs
                  </td>
                </tr>
                <tr>
                  <td className="border p-2">13-14</td>
                  <td className="border p-2">
                    Brain — learn a random/thematic spell
                  </td>
                </tr>
                <tr>
                  <td className="border p-2">15-16</td>
                  <td className="border p-2">Heart — gain three Advances</td>
                </tr>
              </tbody>
            </table>
          );
        }
        if (t.type === 'monsterRareTable') {
          return (
            <table key={idx} className="w-full border-collapse text-sm my-4">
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
                  <td className="border p-2">
                    Spinal Cord — gain thematic Lore
                  </td>
                </tr>
                <tr>
                  <td className="border p-2">3</td>
                  <td className="border p-2">
                    Tongue — speak monster language
                  </td>
                </tr>
                <tr>
                  <td className="border p-2">4</td>
                  <td className="border p-2">
                    Glands — random beneficial mutation
                  </td>
                </tr>
                <tr>
                  <td className="border p-2">5</td>
                  <td className="border p-2">
                    Teeth/Claws/Horn — weapon +2 Hits
                  </td>
                </tr>
                <tr>
                  <td className="border p-2">6</td>
                  <td className="border p-2">Hide/Scales — armour +2 Guard</td>
                </tr>
              </tbody>
            </table>
          );
        }
        return null;
      })}
    </div>
  );
};

export default RulesPage;
