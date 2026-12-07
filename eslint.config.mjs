import js from '@eslint/js';
import eslintConfigPrettier from 'eslint-config-prettier/flat';
import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript';
import { createNodeResolver, importX } from 'eslint-plugin-import-x';
import { defineConfig } from 'eslint/config';
import globals from 'globals';
import { configs as tseslintConfigs } from 'typescript-eslint';

// House baseline: @tawk.to/nx-generators eslint.config.mjs, without the Nx
// plugin (not an Nx repo) and with eslint-plugin-import-x for ESLint 10.
// import-x/order is left out: this package keeps merging from its upstream,
// and reordering imports would turn every merge into import-block conflicts.
export default defineConfig([
  {
    ignores: ['**/dist', '**/node_modules', '**/tmp', '**/coverage'],
  },
  js.configs.recommended,
  tseslintConfigs.recommended,
  importX.flatConfigs.recommended,
  importX.flatConfigs.typescript,
  {
    files: ['**/*.js', '**/*.cjs', '**/*.mjs'],
    languageOptions: {
      globals: {
        module: true,
        require: true,
        process: true,
        __dirname: true,
        __filename: true,
      },
    },
  },
  {
    files: [
      '**/*.ts',
      '**/*.tsx',
      '**/*.cts',
      '**/*.mts',
      '**/*.js',
      '**/*.jsx',
      '**/*.cjs',
      '**/*.mjs',
    ],
    settings: {
      'import-x/resolver-next': [
        createTypeScriptImportResolver({
          project: ['./tsconfig.json', './tests/tsconfig.json'],
          noWarnOnMultipleProjects: true,
          alwaysTryTypes: true,
        }),
        createNodeResolver(),
      ],
    },
    rules: {
      'no-console': 'error',
      'no-nested-ternary': 'error',
      'class-methods-use-this': 'warn',
      eqeqeq: 'error',
      'import-x/newline-after-import': ['error', { count: 1 }],
      // Kept from this package's earlier config (and upstream's)
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-use-before-define': 'off',
      '@typescript-eslint/no-non-null-assertion': 'off',
    },
  },
  {
    files: ['**/*.spec.ts', '**/*.spec.tsx', '**/*.spec.js', '**/*.spec.jsx'],
    languageOptions: {
      globals: globals.jest,
    },
    rules: {
      // chai assertions such as `expect(x).to.be.true` are property accesses
      '@typescript-eslint/no-unused-expressions': 'off',
      '@typescript-eslint/ban-ts-comment': [
        'error',
        {
          'ts-expect-error': 'allow-with-description',
          'ts-ignore': true,
        },
      ],
    },
  },
  eslintConfigPrettier,
]);
