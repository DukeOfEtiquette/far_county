import type { FC } from 'react';
import { SKILLS } from '@src/constants/skills';
import type { CharacterClass } from '@src/types';
import { Theme } from '@src/hooks/useTheme';
import { bgClasses, textClasses } from '@src/theme/styles';

interface Props {
  cls: CharacterClass;
  value: string;
  onChange: (skill: string) => void;
  theme: Theme;
}

const FavoredSkillSection: FC<Props> = ({ cls, value, onChange, theme }) => (
  <div className="space-y-2 border rounded p-2">
    <h3 className={`font-bold ${textClasses[theme]}`}>Favored Skill</h3>
    <ul className={textClasses[theme]}>
      {Object.entries(cls.skillBonuses).map(([name, bonus]) => (
        <li key={name}>
          {name} +{bonus}%
        </li>
      ))}
    </ul>
    {cls.chooseFavoredSkill && (
      <select
        className={`w-full p-2 rounded ${bgClasses[theme]} ${textClasses[theme]}`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {SKILLS.map((s) => (
          <option key={s.name}>{s.name}</option>
        ))}
      </select>
    )}
  </div>
);

export default FavoredSkillSection;
