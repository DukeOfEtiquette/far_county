import { activeClasses, inactiveClasses, deleteClasses } from './classes';

describe('theme utility classes', () => {
  it('provides dark theme classes', () => {
    expect(activeClasses.dark).toBe('bg-gray-700 text-white');
    expect(inactiveClasses.dark).toBe('bg-gray-900 text-white');
    expect(deleteClasses.dark).toBe('bg-red-600');
  });

  it('provides western theme classes', () => {
    expect(activeClasses.western).toBe('bg-gold-500 text-charred');
    expect(inactiveClasses.western).toBe('bg-charred text-amberlite');
    expect(deleteClasses.western).toBe('bg-red-500');
  });

  it('provides light theme classes', () => {
    expect(activeClasses.light).toBe('bg-gray-200 text-gray-900');
    expect(inactiveClasses.light).toBe('bg-white text-gray-900');
    expect(deleteClasses.light).toBe('bg-red-500');
  });

  it('provides eldritch theme classes', () => {
    expect(activeClasses.eldritch).toBe('bg-purple-700 text-green-300');
    expect(inactiveClasses.eldritch).toBe('bg-purple-900 text-green-300');
    expect(deleteClasses.eldritch).toBe('bg-red-700');
  });
});
