import React from 'react';
import { COMBAT_TOOLS } from '../constants/combatTools';
import { Theme } from '../hooks/useTheme';
import { bgClasses, textClasses } from '../theme/styles';

interface Props {
  mode: 'combat' | 'sundry';
  tool: string;
  text: string;
  canAdd: boolean;
  setMode: (m: 'combat' | 'sundry') => void;
  setTool: (t: string) => void;
  setText: (t: string) => void;
  add: () => void;
  theme: Theme;
}

const AddItemControls: React.FC<Props> = ({
  mode,
  tool,
  text,
  canAdd,
  setMode,
  setTool,
  setText,
  add,
  theme,
}) => (
  <div className="flex space-x-2">
    <select
      data-testid="mode-select"
      className={`p-2 rounded ${bgClasses[theme]} ${textClasses[theme]}`}
      value={mode}
      onChange={(e) => setMode(e.target.value as 'combat' | 'sundry')}
    >
      <option value="combat">Combat Tool</option>
      <option value="sundry">Sundry</option>
    </select>
    {mode === 'combat' ? (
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
    )}
    <button
      onClick={add}
      disabled={!canAdd}
      className={`px-3 py-2 rounded ${bgClasses[theme]} ${textClasses[theme]} disabled:opacity-50`}
    >
      Add
    </button>
  </div>
);

export default AddItemControls;
