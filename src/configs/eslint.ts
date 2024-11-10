import { config } from 'typescript-eslint';

import type { Config, ConfigWithExtends, Options } from '../@types';
import {
  Base,
  Eslint,
  EslintComments,
  getImportSort,
  getTypescript,
  getTypescriptDeclaration,
  Import,
  ImportTypescript,
  Javascript,
  Jest,
  Markdown,
  MarkdownTypescript,
  Perfectionist,
  Prettier,
  React,
  ReactA11y,
  ReactHooks,
  ReactNative,
  ReactRedux,
  ReactRefresh,
  Regex,
  RequireSort,
  Sonar,
} from '../plugins';

export function getEslintConfig(
  ignore: Config,
  options?: Options,
  ...configs: Config[]
): ConfigWithExtends[] {
  const Typescript = getTypescript(options?.tsconfig);
  const TypescriptDeclaration = getTypescriptDeclaration(options?.tsconfig);
  const _configs = [
    Base,
    Eslint,
    EslintComments,
    Typescript,
    TypescriptDeclaration,
    Javascript,
    Import,
    ImportTypescript,
    getImportSort(options?.paths),
    RequireSort,
    Markdown,
    MarkdownTypescript,
    Regex,
    Perfectionist,
    Sonar,
    Jest,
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
