// @ts-expect-error dont exist types
import PluginJson from 'eslint-plugin-json';

import type { EslintConfig } from '../types';

const config: EslintConfig = {
  files: ['**/*.json'],
  name: 'json',
  plugins: {
    json: PluginJson,
  },
  processor: 'json/json',
  rules: {
    'json/colon-expected': 'error',
    'json/comma-expected': 'error',
    'json/comma-or-close-backet-expected': 'error',
    'json/comma-or-close-brace-expected': 'error',
    'json/comment-not-permitted': 'error',
    'json/duplicate-key': 'error',
    'json/enum-value-mismatch': 'error',
    'json/invalid-character': 'error',
    'json/invalid-escape-character': 'error',
    'json/invalid-unicode': 'error',
    'json/property-expected': 'error',
    'json/schema-resolve-error': 'error',
    'json/trailing-comma': 'error',
    'json/undefined': 'error',
    'json/unexpected-end-of-comment': 'error',
    'json/unexpected-end-of-number': 'error',
    'json/unexpected-end-of-string': 'error',
    'json/value-expected': 'error',
  },
};

export default config;
