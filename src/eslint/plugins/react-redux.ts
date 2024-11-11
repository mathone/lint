// @ts-expect-error dont exist types
import PluginReactRedux from 'eslint-plugin-react-redux';
import { fixupPluginRules } from '@eslint/compat';

import type { EslintConfig } from '../types';

const config: EslintConfig = {
  files: ['**/*.{js,mjs,cjs,jsx,ts,tsx}'],
  name: 'react-redux',
  plugins: {
    'react-redux': fixupPluginRules(PluginReactRedux),
  },
  rules: {
    'react-hooks/exhaustive-deps': 'warn',
    'react-hooks/rules-of-hooks': 'error',
    'react-redux/connect-prefer-minimum-two-arguments': 'error',
    'react-redux/connect-prefer-named-arguments': 'warn',
    'react-redux/mapDispatchToProps-prefer-parameters-names': 'error',
    'react-redux/mapDispatchToProps-prefer-shorthand': 'error',
    'react-redux/mapDispatchToProps-returns-object': 'error',
    'react-redux/mapStateToProps-no-store': 'error',
    'react-redux/mapStateToProps-prefer-hoisted': 'error',
    'react-redux/mapStateToProps-prefer-parameters-names': 'error',
    'react-redux/mapStateToProps-prefer-selectors': 'error',
    'react-redux/no-unused-prop-types': 'error',
    'react-redux/prefer-separate-component-file': 'warn',
    'react-redux/useSelector-prefer-selectors': 'error',
  },
};

export default config;
