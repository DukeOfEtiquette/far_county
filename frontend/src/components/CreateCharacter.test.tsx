import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import CreateCharacter from './CreateCharacter';
import { CREATE_FORM_KEY } from '../constants/storageKeys';

afterEach(() => {
  cleanup();
  localStorage.clear();
});

test('random button generates a character', () => {
  const onCreate = jest.fn();
  render(<CreateCharacter onCreate={onCreate} theme="dark" />);
  fireEvent.click(screen.getByText('Random'));
  fireEvent.click(screen.getByText('Create'));
  expect(onCreate).toHaveBeenCalled();
  const char = onCreate.mock.calls[0][0];
  expect(char.name).not.toBe('');
  expect(char.inventory.length).toBeGreaterThanOrEqual(1);
  expect(char.inventory.length).toBeLessThanOrEqual(6);
});

test('form state persists between mounts', () => {
  const { unmount } = render(
    <CreateCharacter onCreate={() => {}} theme="dark" />,
  );
  fireEvent.change(screen.getByPlaceholderText('Name'), {
    target: { value: 'Persist' },
  });
  unmount();
  render(<CreateCharacter onCreate={() => {}} theme="dark" />);
  expect(screen.getByPlaceholderText('Name')).toHaveValue('Persist');
});

test('form clears after create', () => {
  const onCreate = jest.fn();
  render(<CreateCharacter onCreate={onCreate} theme="dark" />);
  fireEvent.change(screen.getByPlaceholderText('Name'), {
    target: { value: 'Hero' },
  });
  fireEvent.click(screen.getByText('Create'));
  expect(onCreate).toHaveBeenCalled();
  expect(screen.getByPlaceholderText('Name')).toHaveValue('');
});

test('clear button resets form', () => {
  render(<CreateCharacter onCreate={jest.fn()} theme="dark" />);
  fireEvent.change(screen.getByPlaceholderText('Name'), {
    target: { value: 'Hero' },
  });
  fireEvent.click(screen.getByText('Clear'));
  expect(screen.getByPlaceholderText('Name')).toHaveValue('');
});

test('local storage cleared after create', () => {
  const onCreate = jest.fn();
  const { unmount } = render(
    <CreateCharacter onCreate={onCreate} theme="dark" />,
  );
  fireEvent.change(screen.getByPlaceholderText('Name'), {
    target: { value: 'Hero' },
  });
  fireEvent.click(screen.getByText('Create'));
  unmount();
  expect(onCreate).toHaveBeenCalled();
  expect(localStorage.getItem(CREATE_FORM_KEY)).toBe(
    '{"name":"","clsName":"Adventurer","chosen":{},"loreInput":"","lore":[],"spells":[],"inventory":[]}',
  );
});
