import React from 'react';
import { COMBAT_TOOLS } from '../constants/combatTools';
import { Theme } from '../hooks/useTheme';
import { bgClasses, textClasses } from '../theme/styles';

interface Props {
  mode: 'combat' | 'sundry';
  tool: string;
  text: string;
  setTool: (t: string) => void;
  setText: (t: string) => void;
  theme: Theme;
}

const AddItemInput: React.FC<Props> = ({
  mode,
  tool,
  text,
  setTool,
  setText,
  theme,
}) => (
  mode === 'combat' ? (
    <select
      data-testid="tool-select"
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
      className={`flex-1 p-2 rounded ${bgClasses[theme]} ${textClasses[theme]}`}
      placeholder="Sundry item"
      value={text}
      onChange={(e) => setText(e.target.value)}
    />
  )
);

export default AddItemInput;
