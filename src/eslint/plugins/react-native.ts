// @ts-expect-error dont exist types
import PluginReactNative from 'eslint-plugin-react-native';
// @ts-expect-error dont exist types
import PluginReactNativeGlobals from 'eslint-plugin-react-native-globals';
import ParserBabel from '@babel/eslint-parser';
import { fixupPluginRules } from '@eslint/compat';

import type { EslintConfig } from '../types';

const config: EslintConfig = {
  files: ['**/*.{js,mjs,cjs,jsx,ts,tsx}'],
  languageOptions: {
    globals: PluginReactNativeGlobals.environments.all.globals,
    // @ts-expect-error ???
    parser: ParserBabel,
    parserOptions: {
      ecmaFeatures: {
        jsx: true,
      },
      ecmaVersion: 'latest',
    },
    sourceType: 'module',
  },
  name: 'react-native',
  plugins: {
    'react-native': fixupPluginRules(PluginReactNative),
  },
  rules: {
    'react-native/no-color-literals': 'error',
    'react-native/no-inline-styles': 'error',
    'react-native/no-raw-text': 'off',
    'react-native/no-single-element-style-arrays': 'error',
    'react-native/no-unused-styles': 'error',
    'react-native/sort-styles': ['error', 'asc'],
    'react-native/split-platform-components': 'error',
  },
  settings: {
    'import/ignore': ['node_modules/react-native/index\\.js$'],
  },
};

export default config;
