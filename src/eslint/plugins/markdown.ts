import PluginMarkdown from 'eslint-plugin-markdown';

import type { EslintConfig } from '../types';

const config: EslintConfig = {
  files: ['**/*.md'],
  name: 'markdown',
  plugins: {
    markdown: PluginMarkdown,
  },
  processor: 'markdown/markdown',
};

export default config;
