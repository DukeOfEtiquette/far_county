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

export const skillLightBgClasses: Record<Theme, string> = {
  dark: 'bg-gray-600',
  western: 'bg-bronze',
  light: 'bg-gray-100',
  eldritch: 'bg-purple-800',
};

export const buttonClasses: Record<Theme, string> = {
  dark: 'bg-gray-700 text-white',
  western: 'bg-bronze text-amberlite',
  light: 'bg-gray-200 text-gray-900',
  eldritch: 'bg-purple-900 text-green-300',
};

export const drawerBgClasses: Record<Theme, string> = {
  dark: 'bg-gray-800',
  western: 'bg-charred',
  light: 'bg-white',
  eldritch: 'bg-purple-950',
};
