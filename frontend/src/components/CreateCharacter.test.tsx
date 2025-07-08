import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import CreateCharacter from './CreateCharacter';
import { CREATE_FORM_KEY } from '@src/constants/storageKeys';
import { MAX_INVENTORY_ITEMS } from '@src/constants/limits';
import { baseSkills } from '@src/constants/defaultData';

afterEach(() => {
  cleanup();
  localStorage.clear();
});

test('random buttons generate a character', () => {
  const onCreate = jest.fn();
  render(<CreateCharacter onCreate={onCreate} theme="dark" />);
  fireEvent.change(screen.getByPlaceholderText('Name'), {
    target: { value: 'Hero' },
  });
  fireEvent.click(screen.getAllByText('Random')[0]);
  fireEvent.click(screen.getAllByText('Random')[1]);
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

test('clear buttons reset sections', () => {
  render(<CreateCharacter onCreate={jest.fn()} theme="dark" />);
  fireEvent.click(screen.getAllByText('Add')[0]);
  expect(
    screen.getByText(`Inventory (1/${MAX_INVENTORY_ITEMS})`),
  ).toBeInTheDocument();
  fireEvent.click(screen.getAllByText('Clear')[1]);
  expect(
    screen.getByText(`Inventory (0/${MAX_INVENTORY_ITEMS})`),
  ).toBeInTheDocument();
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
    `{"name":"","clsName":"Adventurer","chosen":{},"favoredSkill":"${baseSkills[0]}","loreInput":"","lore":[],"spells":[],"inventory":[],"improvements":[]}`,
  );
});
