import js from '@eslint/js';
import tseslint from '@typescript-eslint/eslint-plugin';
import react from 'eslint-plugin-react';

export default [
  {
    ignores: ['public/**', 'dist/**', 'node_modules/**', '**/*.min.*'],
  },
  js.configs.recommended,
  ...tseslint.configs['flat/recommended'],
  {
    files: ['**/*.tsx'],
    plugins: { react },
    rules: {
      ...react.configs.flat.recommended.rules,
      'react/react-in-jsx-scope': 'off',
    },
    settings: {
      react: { version: 'detect' },
    },
  },
];
