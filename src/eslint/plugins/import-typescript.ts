import type { EslintConfig } from '../types';

/**
 * ! Need stay right after import config
 */
const config: EslintConfig = {
  files: ['**/*.{ts,tsx}'],
  name: 'import (typescript)',
  rules: {
    'import-x/named': 'off',
  },
  settings: {
    'import-x/extensions': ['.ts', '.tsx'],
    'import-x/external-module-folders': ['node_modules', 'node_modules/@types'],
    'import-x/parsers': {
      '@typescript-eslint/parser': ['.ts', '.tsx'],
    },
    'import-x/resolver': {
      node: { extensions: ['.ts', '.tsx'] },
    },
  },
};

export default config;
