// @ts-expect-error dont exist types
import PluginESlintComments from 'eslint-plugin-eslint-comments';

import type { EslintConfig } from '../types';

const config: EslintConfig = {
  files: ['**/*.{js,mjs,cjs,jsx,ts,tsx}'],
  name: 'eslint-comments',
  plugins: {
    'eslint-comments': PluginESlintComments,
  },
  rules: {
    'eslint-comments/disable-enable-pair': 'error',
    'eslint-comments/no-aggregating-enable': 'error',
    'eslint-comments/no-duplicate-disable': 'error',
    'eslint-comments/no-restricted-disable': 'off',
    'eslint-comments/no-unlimited-disable': 'error',
    'eslint-comments/no-unused-disable': 'off',
    'eslint-comments/no-unused-enable': 'error',
    'eslint-comments/no-use': 'off',
    'eslint-comments/require-description': 'off',
  },
};

export default config;
