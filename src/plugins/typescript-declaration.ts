import TypescriptEslint from 'typescript-eslint';

import type { Config } from '../@types';

export function getTypescriptDeclaration(
  tsConfigPath: string = './tsconfig.json',
): Config {
  return {
    files: ['**/*.d.ts'],
    languageOptions: {
      parser: TypescriptEslint.parser,
      parserOptions: {
        project: tsConfigPath,
      },
      sourceType: 'module',
    },
    name: 'typescript-declaration',
    plugins: {
      '@typescript-eslint': TypescriptEslint.plugin,
    },
    rules: {
      '@typescript-eslint/no-unused-vars': 'off',
    },
  };
}
