import type { Theme } from '../hooks/useTheme';

export const textClasses: Record<Theme, string> = {
  dark: 'text-white',
  western: 'text-amberlite',
  light: 'text-gray-900',
};

export const bgClasses: Record<Theme, string> = {
  dark: 'bg-gray-700',
  western: 'bg-charred',
  light: 'bg-gray-200',
};

export const buttonClasses: Record<Theme, string> = {
  dark: 'bg-gray-700 text-white',
  western: 'bg-bronze text-amberlite',
  light: 'bg-gray-200 text-gray-900',
};

export const themeClasses: Record<Theme, string> = {
  dark: 'bg-gray-900 text-white border-gray-700 font-serif',
  western: 'bg-charred text-gold border-bronze font-display',
  light: 'bg-white text-gray-900 border-gray-300 font-serif',
};
