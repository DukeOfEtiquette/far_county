import type { Theme } from '@src/hooks/useTheme';

export const textClasses: Record<Theme, string> = {
  dark: 'text-white',
  western: 'text-amberlite',
  light: 'text-gray-900',
  eldritch: 'text-green-300',
};

export const bgClasses: Record<Theme, string> = {
  dark: 'bg-gray-700',
  western: 'bg-charred',
  light: 'bg-gray-200',
  eldritch: 'bg-purple-900',
};

export const menuBgClasses: Record<Theme, string> = {
  dark: 'bg-gray-700 bg-opacity-95',
  western: 'bg-charred bg-opacity-95',
  light: 'bg-gray-200 bg-opacity-95',
  eldritch: 'bg-purple-900 bg-opacity-95',
};

export const buttonClasses: Record<Theme, string> = {
  dark: 'bg-gray-700 text-white',
  western: 'bg-bronze text-amberlite',
  light: 'bg-gray-200 text-gray-900',
  eldritch: 'bg-purple-900 text-green-300',
};
