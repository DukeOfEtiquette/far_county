import {
  textClasses,
  bgClasses,
  buttonClasses,
  drawerBgClasses,
} from './styles';

describe('theme style classes', () => {
  it('maps dark theme classes', () => {
    expect(textClasses.dark).toBe('text-white');
    expect(bgClasses.dark).toBe('bg-gray-700');
    expect(buttonClasses.dark).toBe('bg-gray-700 text-white');
    expect(drawerBgClasses.dark).toBe('bg-gray-900');
  });

  it('maps western theme classes', () => {
    expect(textClasses.western).toBe('text-amberlite');
    expect(bgClasses.western).toBe('bg-charred');
    expect(buttonClasses.western).toBe('bg-bronze text-amberlite');
    expect(drawerBgClasses.western).toBe('bg-bronze');
  });

  it('maps light theme classes', () => {
    expect(textClasses.light).toBe('text-gray-900');
    expect(bgClasses.light).toBe('bg-gray-200');
    expect(buttonClasses.light).toBe('bg-gray-200 text-gray-900');
    expect(drawerBgClasses.light).toBe('bg-white');
  });

  it('maps eldritch theme classes', () => {
    expect(textClasses.eldritch).toBe('text-green-300');
    expect(bgClasses.eldritch).toBe('bg-purple-900');
    expect(buttonClasses.eldritch).toBe('bg-purple-900 text-green-300');
    expect(drawerBgClasses.eldritch).toBe('bg-purple-800');
  });
});
