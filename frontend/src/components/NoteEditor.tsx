import type { FC } from 'react';
import MarkdownIt from 'markdown-it';
import MdEditor from 'react-markdown-editor-lite';
import 'react-markdown-editor-lite/lib/index.css';

const parser = new MarkdownIt();

interface Props {
  value: string;
  onChange: (v: string) => void;
}

const NoteEditor: FC<Props> = ({ value, onChange }) => (
  <MdEditor
    value={value}
    style={{ height: '200px' }}
    renderHTML={(txt) => parser.render(txt)}
    onChange={({ text }) => onChange(text)}
  />
);

export default NoteEditor;
