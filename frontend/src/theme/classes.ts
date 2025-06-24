import type { Theme } from '@src/hooks/useTheme';

export const activeClasses: Record<Theme, string> = {
  dark: 'bg-gray-700 text-white',
  western: 'bg-gold-500 text-charred',
  light: 'bg-gray-200 text-gray-900',
  eldritch: 'bg-purple-900 text-green-300',
};

export const inactiveClasses: Record<Theme, string> = {
  dark: 'bg-gray-900 text-white',
  western: 'bg-charred text-amberlite',
  light: 'bg-white text-gray-900',
  eldritch: 'bg-purple-950 text-green-300',
};

export const deleteClasses: Record<Theme, string> = {
  dark: 'bg-red-600',
  western: 'bg-red-500',
  light: 'bg-red-500',
  eldritch: 'bg-green-700',
};
