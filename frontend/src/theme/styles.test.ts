import { textClasses, bgClasses, buttonClasses } from './styles';

describe('theme style classes', () => {
  it('maps dark theme classes', () => {
    expect(textClasses.dark).toBe('text-white');
    expect(bgClasses.dark).toBe('bg-gray-700');
    expect(buttonClasses.dark).toBe('bg-gray-700 text-white');
  });

  it('maps western theme classes', () => {
    expect(textClasses.western).toBe('text-amberlite');
    expect(bgClasses.western).toBe('bg-charred');
    expect(buttonClasses.western).toBe('bg-bronze text-amberlite');
  });

  it('maps light theme classes', () => {
    expect(textClasses.light).toBe('text-gray-900');
    expect(bgClasses.light).toBe('bg-gray-200');
    expect(buttonClasses.light).toBe('bg-gray-200 text-gray-900');
  });
});
