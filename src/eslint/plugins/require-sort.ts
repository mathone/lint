// @ts-expect-error dont exist types
import PluginRequireSort from 'eslint-plugin-require-sort';
import { fixupPluginRules } from '@eslint/compat';

import type { EslintConfig } from '../types';

const config: EslintConfig = {
  files: ['**/*.{js,jsx,mjs,cjs,ts,tsx}'],
  name: 'require-sort',
  plugins: {
    'require-sort': fixupPluginRules(PluginRequireSort),
  },
  rules: {
    'require-sort/require-sort': [
      'error',
      {
        ignoreCase: true,
        ignoreDeclarationSort: true,
        ignorePropertySort: false,
        propertySyntaxSortOrder: ['none', 'single', 'multiple'],
      },
    ],
  },
};

export default config;
