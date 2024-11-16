import { config } from 'typescript-eslint';

import {
  Base,
  Eslint,
  EslintComments,
  getImportSort,
  getTypescript,
  getTypescriptDeclaration,
  getTypescriptPaths,
  Import,
  ImportTypescript,
  Javascript,
  Jest,
  Json,
  Markdown,
  MarkdownJavascript,
  MarkdownTypescript,
  NoSecrets,
  Perfectionist,
  Prettier,
  Promise,
  React,
  ReactA11y,
  ReactHooks,
  ReactNative,
  ReactRedux,
  ReactRefresh,
  Regex,
  RequireSort,
  Sonar,
} from './plugins';
import type { EslintConfig, EslintConfigWithExtends, Options } from './types';

export function getEslintConfig(
  ignore: EslintConfig,
  options?: Options,
  ...configs: EslintConfig[]
): EslintConfigWithExtends[] {
  const Typescript = getTypescript(options?.tsconfig);
  const TypescriptDeclaration = getTypescriptDeclaration(options?.tsconfig);
  const TypescriptPaths = getTypescriptPaths(options?.tsconfig);
  const _configs = [
    Base,
    Eslint,
    EslintComments,
    Typescript,
    TypescriptDeclaration,
    TypescriptPaths,
    Javascript,
    Import,
    ImportTypescript,
    getImportSort(options?.paths),
    RequireSort,
    Markdown,
    MarkdownJavascript,
    MarkdownTypescript,
    Regex,
    Perfectionist,
    Sonar,
    Jest,
    Json,
    Promise,
    NoSecrets,
  ];
  if (options?.type === 'react') {
    _configs.push(React);
    _configs.push(ReactHooks);
    _configs.push(ReactRedux);
    _configs.push(ReactRefresh);
    _configs.push(ReactA11y);
  } else if (options?.type === 'react-native') {
    _configs.push(React);
    _configs.push(ReactHooks);
    _configs.push(ReactRedux);
    _configs.push(ReactRefresh);
    _configs.push(ReactNative);
  }
  return config(..._configs, Prettier, ...configs, ignore);
}
