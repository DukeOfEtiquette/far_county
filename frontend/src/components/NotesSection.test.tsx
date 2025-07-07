import { render, screen, fireEvent } from '@testing-library/react';
import NotesSection from './NotesSection';
import { Note } from '@src/types';
import { textClasses } from '@src/theme/styles';

const notes: Note[] = [{ id: '1', title: 'Start', content: '<p>hi</p>' }];

test('adds a note', () => {
  const onChange = jest.fn();
  render(<NotesSection notes={[]} onChange={onChange} theme="dark" />);
  fireEvent.change(screen.getByPlaceholderText('Title'), {
    target: { value: 'A' },
  });
  fireEvent.click(screen.getByText('Add Note'));
  expect(onChange).toHaveBeenCalled();
});

test('edits a note', () => {
  const onChange = jest.fn();
  render(<NotesSection notes={notes} onChange={onChange} theme="dark" />);
  fireEvent.click(screen.getByText('Edit'));
  fireEvent.change(screen.getByPlaceholderText('Title'), {
    target: { value: 'X' },
  });
  fireEvent.click(screen.getByText('Update Note'));
  expect(onChange).toHaveBeenCalledWith([
    { id: '1', title: 'X', content: '<p>hi</p>' },
  ]);
});

test('applies theme classes', () => {
  render(<NotesSection notes={[]} onChange={() => {}} theme="western" />);
  expect(screen.getByText('Notes').className).toContain(textClasses.western);
});
