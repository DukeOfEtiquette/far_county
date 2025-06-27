import type { FC } from 'react';
import { COMBAT_TOOLS } from '@src/constants/combatTools';
import { Theme } from '@src/hooks/useTheme';
import { bgClasses, textClasses } from '@src/theme/styles';

interface Props {
  mode: 'combat' | 'sundry';
  tool: string;
  text: string;
  setTool: (t: string) => void;
  setText: (t: string) => void;
  theme: Theme;
}

const AddItemInput: FC<Props> = ({
  mode,
  tool,
  text,
  setTool,
  setText,
  theme,
}) =>
  mode === 'combat' ? (
    <select
      data-testid="tool-select"
      aria-label="Combat tool"
      className={`flex-1 p-2 rounded ${bgClasses[theme]} ${textClasses[theme]}`}
      value={tool}
      onChange={(e) => setTool(e.target.value)}
    >
      {COMBAT_TOOLS.map((t) => (
        <option key={t}>{t}</option>
      ))}
    </select>
  ) : (
    <input
      data-testid="sundry-input"
      aria-label="Sundry item"
      className={`flex-1 p-2 rounded ${bgClasses[theme]} ${textClasses[theme]}`}
      placeholder="Sundry item"
      value={text}
      onChange={(e) => setText(e.target.value)}
    />
  );

export default AddItemInput;
