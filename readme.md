<h3 align="center">
  <img
    alt="badge"
    title="badge"
    src="https://img.shields.io/badge/@mathone-lint-%233949ab?style=for-the-badge"
  />
</h3>
<p align="center">
  <img
    alt="banner"
    title="banner"
    src="https://github.com/mathone/lint/blob/main/.github/assets/banner.svg"
  />
</p>
<h3 align="center">
  <img
    alt="language"
    title="language"
    src="https://img.shields.io/github/languages/top/mathone/lint?color=%235c6bc0"
  />
  <img
    alt="code-size"
    title="code-size"
    src="https://img.shields.io/github/languages/code-size/mathone/lint?color=%235c6bc0"
  />
  <img
    alt="issues"
    title="issues"
    src="https://img.shields.io/github/issues/mathone/lint?color=%235c6bc0"
  />
</h3>
<p align="center">
  A comprehensive and customizable lint configuration library for maintaining consistent code quality and style in Typescript projects.
</p>

## 🗂️ Summary

- [🗂️ Summary](#️-summary)
- [📥 Installation](#-installation)
- [🛠️ Configuration](#️-configuration)
  - [ESLint](#eslint)
  - [Prettier](#prettier)
  - [Husky](#husky)
  - [Lint-Staged](#lint-staged)
- [📖 Usage](#-usage)
  - [Running ESLint](#running-eslint)
  - [Running Prettier](#running-prettier)
- [📝 Changelog](#-changelog)
- [👨🏻‍💻 Author](#-author)

---

## 📥 Installation

To install the library, run the following command in the terminal:

```bash
yarn add --dev @mathone/lint
```

## 🛠️ Configuration

After the installation, follow the instructions below to configure `eslint`, `prettier`, `husky` and `lint-staged` in your project.

### ESLint

1. In the root of your project, create a file called `eslint.config.js` with the following content:

```javascript
const { getEslintConfig } = require('@mathone/lint');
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
```

2. This file configures `eslint` to ignore the dist folder and use the path options defined in your `tsconfig.json`.

### Prettier

1. In the root of your project, create a file called `prettier.config.js` with the following content:

```javascript
module.exports = require('@mathone/lint').prettierConfig;
```

2. This ensures that `prettier` uses the default settings defined in the `@mathone/lint` library.

### Husky

To configure Husky with a `pre-commit` hook to run `lint-staged`:

1. In the terminal, run:

```bash
yarn husky init
```

2. In the `.husky/pre-commit` file, add:

```bash
yarn lint-staged
```

This will ensure `lint-staged` runs automatically before each commit, applying lint only to modified files.

### Lint-Staged

To configure `lint-staged`, create a `.lintstagedrc.js` file with the following content:

```javascript
module.exports = require('@mathone/lint').lintStagedConfig;
```

This setup ensures that `lint-staged` uses the configuration defined in `configs/lint-staged.js` to apply linting only to staged files.

## 📖 Usage

After you have configured the `eslint.config.js` and `prettier.config.js` files, you can run ESLint and Prettier on your code to check for compliance and automatically format your code:

### Running ESLint

```bash
yarn eslint .
```

### Running Prettier

```bash
yarn prettier .
```

## 📝 Changelog

For details about changes in each version, please refer to the [changelog.md](./changelog.md).

## 👨🏻‍💻 Author

<a href="https://www.github.com/lucasmathioni">
  <img alt="avatar" width="100px" src="https://avatars.githubusercontent.com/u/25616687?v=4" />
</a>

[![Linkedin Badge](https://img.shields.io/badge/-Lucas_Mathioni-blue?style=flat-square&logo=Linkedin&logoColor=white&link=https://www.linkedin.com/in/mathioni/)](https://www.linkedin.com/in/mathioni/)
[![ICloud Badge](https://img.shields.io/badge/-mathioni@me.com-c14438?style=flat-square&logo=Mail.Ru&logoColor=white&link=mailto:mathioni@me.com)](mailto:mathioni@me.com)
