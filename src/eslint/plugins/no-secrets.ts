import PluginNoSecrets from 'eslint-plugin-no-secrets';

import type { EslintConfig } from '../types';

const config: EslintConfig = {
  files: ['**/*.{js,mjs,cjs,jsx,ts,tsx}'],
  name: 'no secrets',
  plugins: {
    'no-secrets': PluginNoSecrets,
  },
  rules: {
    'no-secrets/no-secrets': 'error',
  },
};

export default config;
