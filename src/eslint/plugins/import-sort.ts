import SimpleImportSort from 'eslint-plugin-simple-import-sort';

import type { EslintConfig, TSConfigPaths } from '../types';

const IMPORT_ONLY = ['^\\u0000'];
const IMPORT_NODE = ['^node:'];
const IMPORT_GENERAL = ['^\\w', '^@\\w'];
const IMPORT_OTHERS = ['^'];
const IMPORT_LOCAL = ['^\\.'];

function sortAlpha(a: string, b: string) {
  return a > b ? 1 : a < b ? -1 : 0;
}

function normalizeImportOrder(paths?: TSConfigPaths): string[][] {
  const imports = [IMPORT_ONLY, IMPORT_NODE, IMPORT_GENERAL];
  if (paths && Object.keys(paths).length) {
    const modules = Object.keys(paths).sort(sortAlpha);
    imports.push(modules);
  }
  imports.push(IMPORT_OTHERS);
  imports.push(IMPORT_LOCAL);
  return imports;
}

export function getImportSort(paths?: TSConfigPaths): EslintConfig {
  const groups = normalizeImportOrder(paths);
  return {
    files: ['**/*.{js,jsx,mjs,cjs,ts,tsx}'],
    name: 'import-sort',
    plugins: {
      'simple-import-sort': SimpleImportSort,
    },
    rules: {
      'import-x/order': 'off',
      'simple-import-sort/exports': 'error',
      'simple-import-sort/imports': ['error', { groups }],
      'sort-imports': 'off',
    },
  };
}
