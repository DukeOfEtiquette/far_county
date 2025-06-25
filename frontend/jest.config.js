export default {
  preset: 'ts-jest/presets/default-esm',
  testEnvironment: 'jsdom',
  extensionsToTreatAsEsm: ['.ts', '.tsx'],
  transformIgnorePatterns: [
    '/node_modules/(?!(react-markdown|remark-gfm|remark-slug)/)',
  ],
  moduleNameMapper: {
    'react-markdown': '<rootDir>/src/__mocks__/react-markdown.tsx',
    '^@src/(.*)$': '<rootDir>/src/$1',
    'remark-gfm': '<rootDir>/src/__mocks__/empty.js',
    'remark-slug': '<rootDir>/src/__mocks__/empty.js',
    '^(\\.{1,2}/.*)\\.js$': '$1',
  },
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  collectCoverage: true,
  coverageDirectory: 'coverage',
  collectCoverageFrom: ['src/**/*.{ts,tsx}', '!src/main.tsx'],
  coverageReporters: ['text', 'lcov'],
  coverageThreshold: {
    global: {
      branches: 50,
      functions: 50,
      lines: 50,
      statements: 50,
    },
  },
};
