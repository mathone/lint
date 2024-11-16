import { type ConfigWithExtends as ConfigWithExtendsBase } from 'typescript-eslint';
import { type TSESLint } from '@typescript-eslint/utils';

export type Options = {
  graphqlSchema?: string;
  paths?: TSConfigPaths;
  /**
   * @default './tsconfig.json'
   */
  tsconfig?: string;
  type: 'api' | 'react-native' | 'react' | 'typescript';
};

export type EslintConfig = TSESLint.FlatConfig.Config;

export type EslintConfigWithExtends = ConfigWithExtendsBase;

export type TSConfigPaths = Record<string, string[]>;
