import React from 'react';
import '@testing-library/jest-dom';
// Simplify markdown rendering for tests
jest.mock('react-markdown', () => ({
  __esModule: true,
  default: ({ children }: { children: React.ReactNode }) =>
    React.createElement('div', null, children),
}));
jest.mock('remark-gfm', () => ({
  __esModule: true,
  default: () => (tree: unknown) => tree,
}));
jest.mock('rehype-slug', () => ({
  __esModule: true,
  default: () => (tree: unknown) => tree,
}));
