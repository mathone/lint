import PluginMarkdown from 'eslint-plugin-markdown';

import type { EslintConfig } from '../types';

const config: EslintConfig = {
  files: ['**/*.md/*.{ts,tsx}'],
  languageOptions: {
    parserOptions: {
      ecmaFeatures: {
        impliedStrict: true,
      },
      project: null,
    },
  },
  name: 'markdown (typescript)',
  plugins: {
    markdown: PluginMarkdown,
  },
  rules: {
    '@typescript-eslint/no-unused-vars': 'off',
    'eol-last': 'off',
    'import/no-unresolved': 'off',
    'no-console': 'off',
    'no-undef': 'off',
    'no-unused-expressions': 'off',
    'no-unused-vars': 'off',
    'padded-blocks': 'off',
    strict: 'off',
    'unicode-bom': 'off',
  },
};

export default config;
