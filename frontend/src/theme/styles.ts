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
