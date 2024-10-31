const { getEslintConfig } = require('./dist');
const tsConfig = require('./tsconfig.json');

module.exports = getEslintConfig(
  {
    ignores: ['dist'],
  },
  {
    paths: tsConfig.compilerOptions.paths,
    tsconfig: './tsconfig.json',
    type: 'typescript',
  },
);
