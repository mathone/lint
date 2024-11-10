// @ts-expect-error dont exist types
import PluginOptimizeRegex from 'eslint-plugin-optimize-regex';

import type { Config } from '../@types';

const config: Config = {
  files: ['**/*.{js,jsx,mjs,cjs,ts,tsx}'],
  name: 'regex',
  plugins: {
    'optimize-regex': PluginOptimizeRegex,
  },
  rules: {
    'optimize-regex/optimize-regex': [
      'warn',
      {
        blacklist: ['charClassClassrangesMerge'],
      },
    ],
  },
};

export default config;
