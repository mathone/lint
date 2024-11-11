// @ts-expect-error dont exist types
import PluginReactHooks from 'eslint-plugin-react-hooks';
import { fixupPluginRules } from '@eslint/compat';

import type { EslintConfig } from '../types';

const config: EslintConfig = {
  files: ['**/*.{js,jsx,mjs,cjs,ts,tsx}'],
  name: 'react-hooks',
  plugins: {
    'react-hooks': fixupPluginRules(PluginReactHooks),
  },
  rules: {
    'react-hooks/exhaustive-deps': 'warn',
    'react-hooks/rules-of-hooks': 'error',
  },
};

export default config;
