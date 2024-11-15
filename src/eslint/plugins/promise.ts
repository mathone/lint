// @ts-expect-error dont exist types
import PluginPromise from 'eslint-plugin-promise';

import type { EslintConfig } from '../types';

const config: EslintConfig = {
  files: ['**/*.{js,mjs,cjs,jsx,ts,tsx}'],
  name: 'promise',
  plugins: {
    promise: PluginPromise,
  },
  rules: {
    'promise/always-return': 'error',
    'promise/avoid-new': 'off',
    'promise/catch-or-return': [
      'error',
      {
        allowFinally: true,
        allowThen: true,
        terminationMethod: ['catch', 'finally'],
      },
    ],
    'promise/no-callback-in-promise': 'warn',
    'promise/no-multiple-resolved': 'error',
    'promise/no-native': 'off',
    'promise/no-nesting': 'error',
    'promise/no-new-statics': 'error',
    'promise/no-promise-in-callback': 'warn',
    'promise/no-return-in-finally': 'error',
    'promise/no-return-wrap': 'error',
    'promise/param-names': [
      'error',
      { rejectPattern: '^_?rej$', resolvePattern: '^_?res$' },
    ],
    'promise/prefer-await-to-then': 'off',
    'promise/spec-only': 'warn',
    'promise/valid-params': 'warn',
  },
};

export default config;
