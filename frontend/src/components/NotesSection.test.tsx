import { render, screen, fireEvent } from '@testing-library/react';
import NotesSection from './NotesSection';
import { textClasses } from '@src/theme/styles';
import { Note } from '@src/types';

jest.mock('react-markdown-editor-lite');

const notes: Note[] = [{ id: '1', title: 'S1', content: 'note' }];

test('adds a note', () => {
  const onChange = jest.fn();
  render(<NotesSection notes={[]} onChange={onChange} theme="dark" />);
  fireEvent.change(screen.getByPlaceholderText('Title'), {
    target: { value: 'T' },
  });
  fireEvent.change(screen.getAllByRole('textbox')[1], {
    target: { value: 'C' },
  });
  fireEvent.click(screen.getByText('Add'));
  expect(onChange).toHaveBeenCalledWith([
    expect.objectContaining({ title: 'T', content: 'C' }),
  ]);
});

test('removes a note', () => {
  const onChange = jest.fn();
  render(<NotesSection notes={notes} onChange={onChange} theme="dark" />);
  fireEvent.click(screen.getByText('Delete'));
  expect(onChange).toHaveBeenCalledWith([]);
});

test('applies theme classes', () => {
  render(<NotesSection notes={[]} onChange={() => {}} theme="western" />);
  expect(screen.getByText('Notes').className).toContain(textClasses.western);
});
