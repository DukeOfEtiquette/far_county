import type { FC } from 'react';
import { Theme } from '../hooks/useTheme';
import { bgClasses, textClasses } from '../theme/styles';
import AddItemModeSelect from './AddItemModeSelect';
import AddItemInput from './AddItemInput';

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

const AddItemControls: FC<Props> = ({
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
    <AddItemModeSelect mode={mode} setMode={setMode} theme={theme} />
    <AddItemInput
      mode={mode}
      tool={tool}
      text={text}
      setTool={setTool}
      setText={setText}
      theme={theme}
    />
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
