// @ts-expect-error dont exist types
import PluginReactRefresh from 'eslint-plugin-react-refresh';

import type { EslintConfig } from '../types';

const config: EslintConfig = {
  files: ['**/*.{js,jsx,mjs,cjs,ts,tsx}'],
  name: 'react-refresh',
  plugins: {
    'react-refresh': PluginReactRefresh,
  },
  rules: {
    'react-refresh/only-export-components': ['warn', { checkJS: true }],
  },
};

export default config;
