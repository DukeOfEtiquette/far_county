import { textClasses, bgClasses, buttonClasses, menuBgClasses } from './styles';

describe('theme style classes', () => {
  it('maps dark theme classes', () => {
    expect(textClasses.dark).toBe('text-white');
    expect(bgClasses.dark).toBe('bg-gray-700');
    expect(buttonClasses.dark).toBe('bg-gray-700 text-white');
    expect(menuBgClasses.dark).toBe('bg-gray-700 bg-opacity-95');
  });

  it('maps western theme classes', () => {
    expect(textClasses.western).toBe('text-amberlite');
    expect(bgClasses.western).toBe('bg-charred');
    expect(buttonClasses.western).toBe('bg-bronze text-amberlite');
    expect(menuBgClasses.western).toBe('bg-charred bg-opacity-95');
  });

  it('maps light theme classes', () => {
    expect(textClasses.light).toBe('text-gray-900');
    expect(bgClasses.light).toBe('bg-gray-200');
    expect(buttonClasses.light).toBe('bg-gray-200 text-gray-900');
    expect(menuBgClasses.light).toBe('bg-gray-200 bg-opacity-95');
  });

  it('maps eldritch theme classes', () => {
    expect(textClasses.eldritch).toBe('text-green-300');
    expect(bgClasses.eldritch).toBe('bg-purple-900');
    expect(buttonClasses.eldritch).toBe('bg-purple-900 text-green-300');
    expect(menuBgClasses.eldritch).toBe('bg-purple-900 bg-opacity-95');
  });
});
