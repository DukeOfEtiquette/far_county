import type { Theme } from '@src/hooks/useTheme';

export const headerClasses: Record<Theme, string> = {
  dark: 'bg-gray-900 text-white border-gray-700 font-serif',
  western: 'bg-charred text-gold border-bronze font-display',
  light: 'bg-white text-gray-900 border-gray-300 font-serif',
  eldritch: 'bg-purple-900 text-green-300 border-green-500 font-mono',
};

export const classCardClasses: Record<Theme, string> = {
  dark: 'bg-gray-800 text-white border-gray-700',
  western: 'bg-charred text-amberlite border-bronze',
  light: 'bg-white text-gray-900 border-gray-300',
  eldritch: 'bg-purple-800 text-green-300 border-green-500',
};

export const navbarClasses: Record<Theme, string> = {
  dark: 'bg-gray-900 border-gray-700',
  western: 'bg-charred border-bronze',
  light: 'bg-white border-gray-300',
  eldritch: 'bg-purple-900 border-green-500',
};
