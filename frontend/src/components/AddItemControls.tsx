import type { FC } from 'react';
import { Theme } from '../hooks/useTheme';
import AddItemModeSelect from './AddItemModeSelect';
import AddItemInput from './AddItemInput';
import AddButton from './AddButton';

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
  <div className="flex flex-wrap items-end gap-2 w-full">
    <AddItemModeSelect mode={mode} setMode={setMode} theme={theme} />
    <AddItemInput
      mode={mode}
      tool={tool}
      text={text}
      setTool={setTool}
      setText={setText}
      theme={theme}
    />
    <div className="ml-auto">
      <AddButton onClick={add} disabled={!canAdd} theme={theme} />
    </div>
  </div>
);

export default AddItemControls;
