import type { LintStagedConfig } from '../@types';

export const lintStagedConfig: LintStagedConfig = {
  '*.{js,jsx,mjs,cjs,ts,tsx,md}': ['prettier --write', 'eslint --fix'],
} as const;

export function getLintStagedConfig(
  config: Record<string, string | string[]> = {},
) {
  return Object.assign({}, lintStagedConfig, config);
}
