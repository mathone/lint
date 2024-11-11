import PluginPerfectionist from 'eslint-plugin-perfectionist';

import type { EslintConfig } from '../types';

const configAlphabetical = { type: 'alphabetical' };

const config: EslintConfig = {
  files: ['**/*.{js,mjs,cjs,jsx,ts,tsx}'],
  name: 'perfectionist',
  plugins: {
    perfectionist: PluginPerfectionist,
  },
  rules: {
    'perfectionist/sort-array-includes': ['error', configAlphabetical],
    'perfectionist/sort-astro-attributes': ['error', configAlphabetical],
    'perfectionist/sort-classes': ['error', configAlphabetical],
    'perfectionist/sort-enums': ['error', configAlphabetical],
    'perfectionist/sort-exports': ['error', configAlphabetical],
    'perfectionist/sort-imports': 'off',
    'perfectionist/sort-interfaces': ['error', configAlphabetical],
    'perfectionist/sort-intersection-types': ['error', configAlphabetical],
    'perfectionist/sort-jsx-props': ['error', configAlphabetical],
    'perfectionist/sort-maps': ['error', configAlphabetical],
    'perfectionist/sort-named-exports': ['error', configAlphabetical],
    'perfectionist/sort-named-imports': ['error', configAlphabetical],
    'perfectionist/sort-object-types': ['error', configAlphabetical],
    'perfectionist/sort-objects': ['error', configAlphabetical],
    'perfectionist/sort-svelte-attributes': ['error', configAlphabetical],
    'perfectionist/sort-switch-case': ['error', configAlphabetical],
    'perfectionist/sort-union-types': ['error', configAlphabetical],
    'perfectionist/sort-variable-declarations': ['warn', configAlphabetical],
  },
};

export default config;
