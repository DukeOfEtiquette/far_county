import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import Randomizer from './Randomizer';
import { buttonClasses } from '../theme/styles';

afterEach(() => cleanup());

test('calls onRandom when Random clicked', () => {
  const onRandom = jest.fn();
  render(<Randomizer onRandom={onRandom} onCreate={() => {}} theme="dark" />);
  fireEvent.click(screen.getByText('Random'));
  expect(onRandom).toHaveBeenCalled();
});

test('calls onCreate when Create clicked', () => {
  const onCreate = jest.fn();
  render(<Randomizer onRandom={() => {}} onCreate={onCreate} theme="dark" />);
  fireEvent.click(screen.getByText('Create'));
  expect(onCreate).toHaveBeenCalled();
});

test('applies theme classes to Random button', () => {
  render(
    <Randomizer onRandom={() => {}} onCreate={() => {}} theme="western" />,
  );
  const btn = screen.getByText('Random') as HTMLElement;
  expect(btn.className).toContain(buttonClasses.western);
});

test('hides Random button when showRandom is false', () => {
  render(
    <Randomizer
      onRandom={() => {}}
      onCreate={() => {}}
      theme="dark"
      showRandom={false}
    />,
  );
  expect(screen.queryByText('Random')).toBeNull();
});

test('hides Create button when showCreate is false', () => {
  render(
    <Randomizer
      onRandom={() => {}}
      onCreate={() => {}}
      theme="dark"
      showCreate={false}
    />,
  );
  expect(screen.queryByText('Create')).toBeNull();
});
