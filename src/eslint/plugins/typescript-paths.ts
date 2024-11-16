import PluginTypescriptPaths from 'eslint-plugin-paths';

import type { EslintConfig } from '../types';

export function getTypescriptPaths(
  tsconfig: string = './tsconfig.json',
): EslintConfig {
  return {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      parserOptions: {
        project: tsconfig,
      },
    },
    name: 'typescript paths',
    plugins: {
      paths: PluginTypescriptPaths,
    },
    rules: {
      'paths/alias': 'error',
    },
  };
}
