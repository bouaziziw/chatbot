/** @type {import('jest').Config} */
export default {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.ts'],
  moduleNameMapper: {
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
    '^@mini-chat/shared$': '<rootDir>/../shared/src/index.ts',
    '^.*/services/chatApi$': '<rootDir>/src/__mocks__/chatApi.ts',
  },
  transform: {
    '^.+\\.tsx?$': ['ts-jest', {
      tsconfig: {
        jsx: 'react-jsx',
        module: 'CommonJS',
        moduleResolution: 'node',
        esModuleInterop: true,
        paths: {
          '@mini-chat/shared': ['../shared/src/index.ts'],
        },
      },
    }],
  },
  testMatch: ['**/__tests__/**/*.test.{ts,tsx}'],
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/__tests__/**',
    '!src/main.tsx',
    '!src/setupTests.ts',
  ],
};
