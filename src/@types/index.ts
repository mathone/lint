import { type Config as PrettierConfigBase } from 'prettier';
import { type ConfigWithExtends as ConfigWithExtendsBase } from 'typescript-eslint';
import { type TSESLint } from '@typescript-eslint/utils';

export type Options = {
  paths?: TSConfigPaths;
  /**
   * @default './tsconfig.json'
   */
  tsconfig?: string;
  type: 'react-native' | 'react' | 'typescript';
};

export type Config = TSESLint.FlatConfig.Config;

export type ConfigWithExtends = ConfigWithExtendsBase;

export type TSConfigPaths = Record<string, string[]>;

export type PrettierConfig = PrettierConfigBase;

export type LintStagedConfig = Record<string, string | string[]>;
