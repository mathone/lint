import PluginMarkdown from 'eslint-plugin-markdown';

import type { Config } from '../@types';

const config: Config = {
  files: ['**/*.md'],
  name: 'markdown',
  plugins: {
    markdown: PluginMarkdown,
  },
  processor: 'markdown/markdown',
};

export default config;
