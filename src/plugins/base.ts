import Globals from 'globals';

import type { Config } from '../@types';

const config: Config = {
  files: ['**/*'],
  languageOptions: {
    globals: Globals.node,
  },
  name: 'base',
};

export default config;
