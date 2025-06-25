import { headerClasses, classCardClasses, navbarClasses } from './components';

describe('theme component classes', () => {
  it('provides dark theme classes', () => {
    expect(headerClasses.dark).toBe(
      'bg-gray-900 text-white border-gray-700 font-serif',
    );
    expect(classCardClasses.dark).toBe(
      'bg-gray-800 text-white border-gray-700',
    );
    expect(navbarClasses.dark).toBe('bg-gray-900 border-gray-700');
  });

  it('provides western theme classes', () => {
    expect(headerClasses.western).toBe(
      'bg-charred text-gold border-bronze font-display',
    );
    expect(classCardClasses.western).toBe(
      'bg-charred text-amberlite border-bronze',
    );
    expect(navbarClasses.western).toBe('bg-charred border-bronze');
  });

  it('provides light theme classes', () => {
    expect(headerClasses.light).toBe(
      'bg-white text-gray-900 border-gray-300 font-serif',
    );
    expect(classCardClasses.light).toBe(
      'bg-white text-gray-900 border-gray-300',
    );
    expect(navbarClasses.light).toBe('bg-white border-gray-300');
  });

  it('provides eldritch theme classes', () => {
    expect(headerClasses.eldritch).toBe(
      'bg-purple-900 text-green-300 border-green-500 font-mono',
    );
    expect(classCardClasses.eldritch).toBe(
      'bg-purple-800 text-green-300 border-green-500',
    );
    expect(navbarClasses.eldritch).toBe('bg-purple-900 border-green-500');
  });
});
