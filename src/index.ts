import {
  config as configBase,
  type ConfigWithExtends,
} from 'typescript-eslint';

import type { Config, Options } from './@types';
import Base from './base';
import Eslint from './eslint';
import EslintComments from './eslint-comments';
import Import from './import';
import { getImportSort } from './import-sort';
import ImportTypescript from './import-typescript';
import Javascript from './javascript';
import Jest from './jest';
import Markdown from './markdown';
import MarkdownJavascript from './markdown-javascript';
import MarkdownTypescript from './markdown-typescript';
import Perfectionist from './perfectionist';
import Prettier from './prettier';
import React from './react';
import ReactA11y from './react-a11y';
import ReactHooks from './react-hooks';
import ReactNative from './react-native';
import ReactRedux from './react-redux';
import ReactRefresh from './react-refresh';
import Regex from './regex';
import RequireSort from './require-sort';
import Sonar from './sonar';
import { getTypescript } from './typescript';
import { getTypescriptDeclaration } from './typescript-declaration';

export type * from './@types';
export * from './configs';

export function getEslintConfig(
  ignore: Config,
  options?: Options,
): ConfigWithExtends[] {
  const Typescript = getTypescript(options?.tsconfig);
  const TypescriptDeclaration = getTypescriptDeclaration(options?.tsconfig);
  const configs = [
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
    MarkdownJavascript,
    MarkdownTypescript,
    Regex,
    Perfectionist,
    Sonar,
    Jest,
  ];
  if (options?.type === 'react') {
    configs.push(React);
    configs.push(ReactHooks);
    configs.push(ReactRedux);
    configs.push(ReactRefresh);
    configs.push(ReactA11y);
  } else if (options?.type === 'react-native') {
    configs.push(React);
    configs.push(ReactHooks);
    configs.push(ReactRedux);
    configs.push(ReactRefresh);
    configs.push(ReactNative);
  }
  return configBase(...configs, Prettier, ignore);
}
