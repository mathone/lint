import Globals from 'globals';

import type { EslintConfig } from '../types';

const config: EslintConfig = {
  files: ['**/*'],
  languageOptions: {
    globals: Globals.node,
  },
  name: 'base',
};

export default config;
