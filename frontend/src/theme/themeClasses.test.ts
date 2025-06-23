import { textClasses, bgClasses, buttonClasses } from './styles';
import { activeClasses, inactiveClasses, deleteClasses } from './classes';

describe('theme class maps', () => {
  test('styles contain expected values', () => {
    expect(textClasses).toEqual({
      dark: 'text-white',
      western: 'text-amberlite',
      light: 'text-gray-900',
    });
    expect(bgClasses).toEqual({
      dark: 'bg-gray-700',
      western: 'bg-charred',
      light: 'bg-gray-200',
    });
    expect(buttonClasses).toEqual({
      dark: 'bg-gray-700 text-white',
      western: 'bg-bronze text-amberlite',
      light: 'bg-gray-200 text-gray-900',
    });
  });

  test('class maps contain expected values', () => {
    expect(activeClasses).toEqual({
      dark: 'bg-gray-700 text-white',
      western: 'bg-gold-500 text-charred',
      light: 'bg-gray-200 text-gray-900',
    });
    expect(inactiveClasses).toEqual({
      dark: 'bg-gray-900 text-white',
      western: 'bg-charred text-amberlite',
      light: 'bg-white text-gray-900',
    });
    expect(deleteClasses).toEqual({
      dark: 'bg-red-600',
      western: 'bg-red-500',
      light: 'bg-red-500',
    });
  });
});
