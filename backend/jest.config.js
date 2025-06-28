module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  globalSetup: './jest.globalSetup.js',
  globalTeardown: './jest.globalTeardown.js',
  testTimeout: 30000,
  testPathIgnorePatterns: ['/dist/'],
  collectCoverage: true,
  coverageDirectory: 'coverage',
  moduleNameMapper: {
    '^@src/(.*)$': '<rootDir>/src/$1',
  },
  coverageThreshold: {
    global: {
      branches: 75,
      functions: 60,
      lines: 80,
      statements: 80,
    },
  },
};
