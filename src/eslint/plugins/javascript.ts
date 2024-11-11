import Globals from 'globals';

import type { EslintConfig } from '../types';

/**
 * ! Need stay right after Typescript
 */
const config: EslintConfig = {
  files: ['**/*.{js,jsx,mjs,cjs}'],
  languageOptions: {
    globals: Globals.commonjs,
  },
  name: 'javascript',
  rules: {
    'constructor-super': 'off',
    'getter-return': 'off',
    'no-array-constructor': 'off',
    'no-const-assign': 'off',
    'no-dupe-args': 'off',
    'no-dupe-class-members': 'off',
    'no-dupe-keys': 'off',
    'no-func-assign': 'off',
    'no-import-assign': 'off',
    'no-loss-of-precision': 'off',
    'no-new-symbol': 'off',
    'no-obj-calls': 'off',
    'no-redeclare': 'off',
    'no-setter-return': 'off',
    'no-this-before-super': 'off',
    'no-undef': 'off',
    'no-unreachable': 'off',
    'no-unsafe-negation': 'off',
    'no-unused-vars': 'off',
    'no-var': 'error',
    'prefer-const': 'error',
    'prefer-rest-params': 'error',
    'prefer-spread': 'error',
  },
};

export default config;
