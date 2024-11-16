import { processors, rules } from '@graphql-eslint/eslint-plugin';

import type { EslintConfig } from '../types';

export function getGraphqlJS(): EslintConfig {
  return {
    files: ['**/*.{js,mjs,cjs,jsx,ts,tsx}'],
    name: 'graphql (javascript/typescript)',
    processor: processors.graphql,
  };
}

export function getGraphql(schema: string = './schema.graphql'): EslintConfig {
  return {
    files: ['**/*.graphql', '**/*.gql'],
    languageOptions: {
      parserOptions: { schema },
    },
    name: 'graphql',
    plugins: {
      '@graphql-eslint': { rules },
    },
    rules: {
      '@graphql-eslint/description-style': 'error',
      '@graphql-eslint/executable-definitions': 'error',
      '@graphql-eslint/fields-on-correct-type': 'error',
      '@graphql-eslint/fragments-on-composite-type': 'error',
      '@graphql-eslint/known-argument-names': 'error',
      '@graphql-eslint/known-directives': 'error',
      '@graphql-eslint/known-fragment-names': 'error',
      '@graphql-eslint/known-type-names': 'error',
      '@graphql-eslint/lone-anonymous-operation': 'error',
      '@graphql-eslint/lone-schema-definition': 'error',
      '@graphql-eslint/naming-convention': [
        'warn',
        {
          Argument: 'camelCase',
          DirectiveDefinition: 'camelCase',
          EnumValueDefinition: 'UPPER_CASE',
          FieldDefinition: 'camelCase',
          'FieldDefinition[parent.name.value=Mutation]': {
            forbiddenPrefixes: ['mutation'],
            forbiddenSuffixes: ['Mutation'],
          },
          'FieldDefinition[parent.name.value=Query]': {
            forbiddenPrefixes: ['query', 'get'],
            forbiddenSuffixes: ['Query'],
          },
          'FieldDefinition[parent.name.value=Subscription]': {
            forbiddenPrefixes: ['subscription'],
            forbiddenSuffixes: ['Subscription'],
          },
          FragmentDefinition: {
            forbiddenPrefixes: ['Fragment'],
            forbiddenSuffixes: ['Fragment'],
            style: 'PascalCase',
          },
          InputValueDefinition: 'camelCase',
          OperationDefinition: {
            forbiddenPrefixes: ['Query', 'Mutation', 'Subscription', 'Get'],
            forbiddenSuffixes: ['Query', 'Mutation', 'Subscription'],
            style: 'PascalCase',
          },
          types: 'PascalCase',
          VariableDefinition: 'camelCase',
        },
      ],
      '@graphql-eslint/no-anonymous-operations': 'error',
      '@graphql-eslint/no-case-insensitive-enum-values-duplicates': 'error',
      '@graphql-eslint/no-deprecated': 'error',
      '@graphql-eslint/no-duplicate-fields': 'error',
      '@graphql-eslint/no-fragment-cycles': 'error',
      '@graphql-eslint/no-hashtag-description': 'error',
      '@graphql-eslint/no-typename-prefix': 'error',
      '@graphql-eslint/no-undefined-variables': 'error',
      '@graphql-eslint/no-unreachable-types': 'error',
      '@graphql-eslint/no-unused-fragments': 'error',
      '@graphql-eslint/no-unused-variables': 'error',
      '@graphql-eslint/one-field-subscriptions': 'error',
      '@graphql-eslint/overlapping-fields-can-be-merged': 'error',
      '@graphql-eslint/possible-fragment-spread': 'error',
      '@graphql-eslint/provided-required-arguments': 'error',
      '@graphql-eslint/require-deprecation-reason': 'error',
      '@graphql-eslint/require-description': [
        'error',
        {
          DirectiveDefinition: true,
          types: true,
        },
      ],
      '@graphql-eslint/require-id-when-available': 'error',
      '@graphql-eslint/scalar-leafs': 'error',
      '@graphql-eslint/selection-set-depth': [
        'error',
        {
          maxDepth: 7,
        },
      ],
      '@graphql-eslint/strict-id-in-types': 'error',
      '@graphql-eslint/unique-argument-names': 'error',
      '@graphql-eslint/unique-directive-names': 'error',
      '@graphql-eslint/unique-directive-names-per-location': 'error',
      '@graphql-eslint/unique-field-definition-names': 'error',
      '@graphql-eslint/unique-input-field-names': 'error',
      '@graphql-eslint/unique-operation-types': 'error',
      '@graphql-eslint/unique-type-names': 'error',
      '@graphql-eslint/unique-variable-names': 'error',
      '@graphql-eslint/value-literals-of-correct-type': 'error',
      '@graphql-eslint/variables-are-input-types': 'error',
      '@graphql-eslint/variables-in-allowed-position': 'error',
    },
  };
}
