import {
  config as configBase,
  type ConfigWithExtends,
} from 'typescript-eslint';

import type { Config, Options } from './@types';
import Base from './base';
import Eslint from './eslint';
import Javascript from './javascript';
import { getTypescript } from './typescript';
import { getTypescriptDeclaration } from './typescript-declaration';

export type * from './@types';

export function getEslintConfig(
  ignore: Config,
  options?: Options,
): ConfigWithExtends[] {
  const Typescript = getTypescript(options?.tsconfig);
  const TypescriptDeclaration = getTypescriptDeclaration(options?.tsconfig);
  const configs = [
    Base,
    Eslint,
    Typescript,
    TypescriptDeclaration,
    Javascript,
  ];
  return configBase(...configs, ignore);
}
