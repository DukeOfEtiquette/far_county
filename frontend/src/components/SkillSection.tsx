import SkillSelector from './SkillSelector';
import { baseSkills } from '@src/constants/defaultData';
import { Theme } from '@src/hooks/useTheme';
import { textClasses, buttonClasses } from '@src/theme/styles';
import { deleteClasses } from '@src/theme/classes';

interface Props {
  chosen: Record<string, number>;
  toggle: (skill: string, val: number) => void;
  randomizeStats: () => void;
  clearStats: () => void;
  theme: Theme;
}

const SkillSection = ({
  chosen,
  toggle,
  randomizeStats,
  clearStats,
  theme,
}: Props) => (
  <div className="space-y-2 border rounded p-2">
    <div className="flex gap-2">
      <button
        onClick={randomizeStats}
        className={`flex-1 px-4 py-2 rounded ${buttonClasses[theme]}`}
      >
        Random
      </button>
      <button
        onClick={clearStats}
        className={`flex-1 px-4 py-2 rounded text-white ${deleteClasses[theme]}`}
      >
        Clear
      </button>
    </div>
    <p className={`${textClasses[theme]}`}>
      Pick 2 skills at 60, 2 at 50, 2 at 40
    </p>
    <SkillSelector
      skills={baseSkills}
      selected={chosen}
      onToggle={toggle}
      theme={theme}
    />
  </div>
);

export default SkillSection;
