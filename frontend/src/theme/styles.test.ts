import {
  textClasses,
  bgClasses,
  buttonClasses,
  lightBgClasses,
} from './styles';

describe('theme style classes', () => {
  it('maps dark theme classes', () => {
    expect(textClasses.dark).toBe('text-white');
    expect(bgClasses.dark).toBe('bg-gray-700');
    expect(lightBgClasses.dark).toBe('bg-gray-600');
    expect(buttonClasses.dark).toBe('bg-gray-700 text-white');
  });

  it('maps western theme classes', () => {
    expect(textClasses.western).toBe('text-amberlite');
    expect(bgClasses.western).toBe('bg-charred');
    expect(lightBgClasses.western).toBe('bg-bronze');
    expect(buttonClasses.western).toBe('bg-charred text-amberlite');
  });

  it('maps light theme classes', () => {
    expect(textClasses.light).toBe('text-gray-900');
    expect(bgClasses.light).toBe('bg-gray-200');
    expect(lightBgClasses.light).toBe('bg-gray-100');
    expect(buttonClasses.light).toBe('bg-gray-200 text-gray-900');
  });

  it('maps eldritch theme classes', () => {
    expect(textClasses.eldritch).toBe('text-green-300');
    expect(bgClasses.eldritch).toBe('bg-purple-900');
    expect(lightBgClasses.eldritch).toBe('bg-purple-800');
    expect(buttonClasses.eldritch).toBe('bg-purple-900 text-green-300');
  });
});
