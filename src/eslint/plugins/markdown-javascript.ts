import PluginMarkdown from 'eslint-plugin-markdown';

import type { EslintConfig } from '../types';

const config: EslintConfig = {
  files: ['**/*.md/*.{js,mjs,cjs,jsx}'],
  languageOptions: {
    parserOptions: {
      ecmaFeatures: {
        impliedStrict: true,
      },
      project: null,
    },
  },
  name: 'markdown (javascript)',
  plugins: {
    markdown: PluginMarkdown,
  },
  rules: {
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
