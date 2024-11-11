import PluginImportX from 'eslint-plugin-import-x';

import type { EslintConfig } from '../types';

const config: EslintConfig = {
  files: ['**/*.{js,mjs,cjs,jsx}'],
  name: 'import',
  plugins: {
    'import-x': PluginImportX,
  },
  rules: {
    'import-x/default': 'error',
    'import-x/export': 'error',
    'import-x/first': 'error',
    'import-x/named': 'error',
    'import-x/namespace': 'error',
    'import-x/newline-after-import': 'error',
    'import-x/no-duplicates': 'warn',
    'import-x/no-named-as-default': 'off',
    'import-x/no-named-as-default-member': 'warn',
    'import-x/no-unresolved': 'off',
  },
  settings: {
    'import-x/extensions': ['.js', '.mjs', '.cjs', '.jsx'],
    'import-x/external-module-folders': ['node_modules', 'node_modules/@types'],
    'import-x/ignore': ['react-native'],
    'import-x/resolver': {
      node: { extensions: ['.js', '.mjs', '.cjs', '.jsx'] },
    },
  },
};

export default config;
