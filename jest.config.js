const isDebuggerAttached = (() => {
  try {
    return !!require('inspector').url();
  } catch (e) {
    return false;
  }
})();

const testTimeout = () => (isDebuggerAttached ? Infinity : 60000);

const unitTestConfig = {
  moduleDirectories: ['node_modules'],
  extensionsToTreatAsEsm: ['.ts'],
  moduleFileExtensions: ['js', 'ts'],
  setupFiles: ['./jest-setup/unit-test-setup.js'],
  roots: ['<rootDir>/src/'],
  testEnvironment: 'node',
  testRegex: '.*\\.test\\.ts$',
  displayName: {
    name: 'unit',
    color: 'blue',
  },
  moduleNameMapper: {
    '^#src/(.*)\\.js$': '<rootDir>/src/$1',
    // These packages only export an "import" condition, see transform below.
    '^@chevrotain/([^/]+)$':
      '<rootDir>/node_modules/@chevrotain/$1/lib/src/api.js',
  },
  transform: {
    '^.+\\.ts$': [
      'ts-jest',
      { useESM: true, tsconfig: './tsconfig.test.json' },
    ],
    // @mrleebo/prisma-ast is CommonJS and loads chevrotain, which is ESM-only,
    // with require(). Jest does not support that on Node 22, so compile
    // chevrotain to CommonJS for tests.
    '/node_modules/(@chevrotain|chevrotain)/.+\\.js$': [
      'ts-jest',
      {
        diagnostics: false,
        tsconfig: {
          allowJs: true,
          isolatedModules: true,
          module: 'commonjs',
          moduleResolution: 'node',
          target: 'es2022',
        },
      },
    ],
  },
  transformIgnorePatterns: ['/node_modules/(?!(@chevrotain|chevrotain)/)'],
};

export default {
  testTimeout: testTimeout(),
  projects: [unitTestConfig],
};
