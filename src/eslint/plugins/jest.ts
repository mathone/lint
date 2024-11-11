// @ts-expect-error dont exist types
import PluginJest from 'eslint-plugin-jest';

import type { EslintConfig } from '../types';

const config: EslintConfig = {
  files: ['**/*.{spec,test}.{js,jsx,mjs,cjs,ts,tsx}'],
  languageOptions: {
    globals: PluginJest.environments.globals.globals,
  },
  name: 'jest',
  plugins: {
    jest: PluginJest,
  },
  rules: {
    'jest/expect-expect': 'warn',
    'jest/no-alias-methods': 'error',
    'jest/no-commented-out-tests': 'warn',
    'jest/no-conditional-expect': 'error',
    'jest/no-deprecated-functions': 'error',
    'jest/no-disabled-tests': 'warn',
    'jest/no-done-callback': 'error',
    'jest/no-export': 'error',
    'jest/no-focused-tests': 'error',
    'jest/no-identical-title': 'error',
    'jest/no-interpolation-in-snapshots': 'error',
    'jest/no-jasmine-globals': 'error',
    'jest/no-mocks-import': 'error',
    'jest/no-standalone-expect': 'error',
    'jest/no-test-prefixes': 'error',
    'jest/valid-describe-callback': 'error',
    'jest/valid-expect': 'error',
    'jest/valid-expect-in-promise': 'error',
    'jest/valid-title': 'error',
  },
};

export default config;
